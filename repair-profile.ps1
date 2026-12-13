# repair-profile.ps1 — 一键修复 dsh-effort-slider-pro 在 DSH profile 里的安装（幂等，可反复运行）
#
# 什么时候用：模型菜单里突然没有滑条 / 没有速度行（插件静默不加载），
# 通常是 profile 的 node_modules 链接被依赖同步清掉了。本脚本会把它补回来，
# 并把 pnpm-lock.yaml 的 importer 条目一并补上，避免下次再被当成“多余依赖”清掉。
#
# 用法：
#   powershell -ExecutionPolicy Bypass -File repair-profile.ps1            # 修 desktop
#   powershell -ExecutionPolicy Bypass -File repair-profile.ps1 -Profile tui
[CmdletBinding()]
param(
  [string]$Profile = "desktop",
  [string]$DshHome = $(if ($env:DSH_HOME) { $env:DSH_HOME } else { Join-Path $env:USERPROFILE ".dsh" }),
  [string]$PluginDir = ""
)

$ErrorActionPreference = "Stop"
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$Name = "dsh-effort-slider-pro"

if (-not $PluginDir) {
  $PluginDir = if ($PSScriptRoot) { $PSScriptRoot } else { Split-Path -Parent $MyInvocation.MyCommand.Path }
}

function Say($m) { Write-Host "  $m" }
function Good($m) { Write-Host "  [ok] $m" -ForegroundColor Green }
function Fail($m) { Write-Host "[x] $m" -ForegroundColor Red; exit 1 }

Write-Host ""
Write-Host "=== 修复 dsh-effort-slider-pro 安装 ===" -ForegroundColor Cyan
Say "DSH home : $DshHome"
Say "profile  : $Profile"
Say "plugin   : $PluginDir"

$profileDir = Join-Path $DshHome (Join-Path "profiles" $Profile)
if (-not (Test-Path -LiteralPath $profileDir)) { Fail "找不到 profile 目录：$profileDir" }
$manifestPath = Join-Path $profileDir "package.json"
if (-not (Test-Path -LiteralPath $manifestPath)) { Fail "profile 里没有 package.json：$manifestPath" }
$PluginDir = (Get-Item -LiteralPath $PluginDir).FullName.TrimEnd([IO.Path]::DirectorySeparatorChar)
$pluginManifest = Join-Path $PluginDir "package.json"
if (-not (Test-Path -LiteralPath $pluginManifest)) { Fail "插件目录里没有 package.json：$PluginDir" }
$plugin = Get-Content -LiteralPath $pluginManifest -Raw -Encoding utf8 | ConvertFrom-Json
if ($plugin.name -ne $Name) { Fail "插件 package.json 的包名不是 $Name" }

$depSpec = "link:" + ($PluginDir -replace "\\", "/")

# ---- 1. node_modules 链接 ----
$modulesDir = Join-Path $profileDir "node_modules"
$linkPath = Join-Path $modulesDir $Name
$existing = Get-Item -LiteralPath $linkPath -Force -ErrorAction SilentlyContinue
$targetOk = $false
if ($existing) {
  if ($existing.LinkType -eq "Junction" -or $existing.LinkType -eq "SymbolicLink") {
    $dest = @($existing.Target)[0]
    if ($dest) {
      if (-not [IO.Path]::IsPathRooted($dest)) { $dest = Join-Path $modulesDir $dest }
      $actual = [IO.Path]::GetFullPath($dest).TrimEnd([IO.Path]::DirectorySeparatorChar)
      if ($actual -ieq $PluginDir) { $targetOk = $true }
    }
  } elseif ($existing.PSIsContainer) {
    Fail "node_modules\$Name 是真实目录，不是链接；请先手动移走再运行"
  }
}
if ($targetOk) {
  Good "node_modules\$Name 链接已存在且指向正确"
} else {
  if ($existing) {
    if ($existing.LinkType) { [IO.Directory]::Delete($linkPath) } else { Fail "无法处理已有路径：$linkPath" }
  }
  [IO.Directory]::CreateDirectory($modulesDir) | Out-Null
  if ($env:OS -eq "Windows_NT") {
    $cmdLine = 'mklink /J "' + $linkPath + '" "' + $PluginDir + '"'
    $mk = cmd /c $cmdLine 2>&1
    if ($LASTEXITCODE -ne 0) { Fail ("mklink 失败：" + ($mk -join " ")) }
  } else {
    New-Item -ItemType SymbolicLink -Path $linkPath -Target $PluginDir -ErrorAction Stop | Out-Null
  }
  Good "已重建 node_modules\$Name -> $PluginDir"
}
if (-not (Test-Path -LiteralPath (Join-Path $linkPath "package.json"))) { Fail "链接下读不到 package.json" }

# ---- 2. package.json：依赖 + bundles ----
$raw = Get-Content -LiteralPath $manifestPath -Raw -Encoding utf8
try { $manifest = $raw | ConvertFrom-Json } catch { Fail "profile package.json 解析失败：$($_.Exception.Message)" }
if (-not $manifest.PSObject.Properties["dependencies"]) { $manifest | Add-Member -NotePropertyName dependencies -NotePropertyValue ([pscustomobject]@{}) -Force }
if (-not $manifest.PSObject.Properties["dsh"]) { $manifest | Add-Member -NotePropertyName dsh -NotePropertyValue ([pscustomobject]@{}) -Force }
if (-not $manifest.dsh.PSObject.Properties["profile"]) { $manifest.dsh | Add-Member -NotePropertyName profile -NotePropertyValue ([pscustomobject]@{}) -Force }
$depProp = $manifest.dependencies.PSObject.Properties[$Name]
$depCurrent = if ($depProp) { $depProp.Value } else { $null }
$bundles = @($manifest.dsh.profile.bundles)
$needDep = ($depCurrent -ne $depSpec)
$needBundle = ($bundles -notcontains $Name)
if ($needDep -or $needBundle) {
  if ($needDep) { $manifest.dependencies | Add-Member -NotePropertyName $Name -NotePropertyValue $depSpec -Force }
  if ($needBundle) { $bundles += $Name }
  $manifest.dsh.profile | Add-Member -NotePropertyName bundles -NotePropertyValue $bundles -Force
  $json = $manifest | ConvertTo-Json -Depth 20
  try { $null = $json | ConvertFrom-Json } catch { Fail "写回前校验失败：$($_.Exception.Message)" }
  $backup = "$manifestPath.bak-repair-" + [guid]::NewGuid().ToString("N")
  Copy-Item -LiteralPath $manifestPath -Destination $backup -Force
  [IO.File]::WriteAllText($manifestPath, $json, $utf8NoBom)
  Good "package.json 已补依赖与 bundles（备份 $backup）"
} else {
  Good "package.json 依赖与 bundles 已就绪"
}

# ---- 3. pnpm-lock.yaml importer 条目 ----
$lockPath = Join-Path $profileDir "pnpm-lock.yaml"
if (Test-Path -LiteralPath $lockPath) {
  $lockRaw = Get-Content -LiteralPath $lockPath -Raw -Encoding utf8
  $nl = if ($lockRaw -match "`r`n") { "`r`n" } else { "`n" }
  $lines = @($lockRaw -split "`r?`n")
  $keyLine = "      $Name" + ":"
  $specLine = "        specifier: " + $depSpec
  $verLine = "        version: " + $depSpec
  $idx = -1
  for ($i = 0; $i -lt $lines.Count; $i++) { if ($lines[$i] -eq $keyLine) { $idx = $i; break } }
  $changed = $false
  if ($idx -ge 0) {
    if ($lines[$idx + 1] -ne $specLine) { $lines[$idx + 1] = $specLine; $changed = $true }
    if ($lines[$idx + 2] -ne $verLine) { $lines[$idx + 2] = $verLine; $changed = $true }
    if ($changed) { Good "pnpm-lock.yaml 条目已修正" } else { Good "pnpm-lock.yaml 条目已就绪" }
  } else {
    $depIdx = -1
    $scanTo = [Math]::Min($lines.Count - 1, 40)
    for ($i = 0; $i -le $scanTo; $i++) { if ($lines[$i] -eq "    dependencies:") { $depIdx = $i; break } }
    if ($depIdx -lt 0) {
      Write-Host "  [warn] pnpm-lock.yaml 里找不到 importer dependencies，跳过" -ForegroundColor Yellow
    } else {
      $head = @()
      if ($depIdx -ge 0) { $head = @($lines[0..$depIdx]) }
      $tail = @()
      if ($depIdx + 1 -le $lines.Count - 1) { $tail = @($lines[($depIdx + 1)..($lines.Count - 1)]) }
      $lines = @($head) + @($keyLine, $specLine, $verLine) + @($tail)
      $changed = $true
      Good "pnpm-lock.yaml 已补 importer 条目"
    }
  }
  if ($changed) {
    $backup = "$lockPath.bak-repair-" + [guid]::NewGuid().ToString("N")
    Copy-Item -LiteralPath $lockPath -Destination $backup -Force
    [IO.File]::WriteAllText($lockPath, (($lines -join $nl) -replace "($nl)+$", "") + $nl, $utf8NoBom)
    Say "备份：$backup"
  }
} else {
  Write-Host "  [warn] profile 没有 pnpm-lock.yaml（非 pnpm 管理），跳过锁文件" -ForegroundColor Yellow
}

# ---- 4. 校验 ----
$verify = Get-Content -LiteralPath (Join-Path $linkPath "package.json") -Raw -Encoding utf8 | ConvertFrom-Json
if ($verify.name -ne $Name) { Fail "通过链接读到的包名不对" }
Good "校验通过：DSH 启动时会从 $linkPath 加载 $Name"
Write-Host ""
Write-Host "完成。多数情况下刷新窗口（Ctrl+R）即可；不行就完全退出重开 DSH Desktop。" -ForegroundColor Green
Write-Host ""
