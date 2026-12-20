/**
 * dsh-effort-slider-pro — 宿主半边
 *
 * 这个插件分两半：
 *   - 客户端（`lib/client.js`）：模型选择器里的「推理等级」滑条 + 「标准 / Fast Mode / 减少思考 / 没有思考 / Ultra」速度档。
 *   - 宿主（本文件）：把速度档**真实落到模型请求上**。
 *
 * 速度档怎么生效？三条通道（前两条不依赖 OpenAI 的 `service_tier`，DSH 的适配层没有这个字段）：
 *   0. Fast Mode：由 `lib/fast-proxy.js` 在 127.0.0.1:17843 起一个仅回环的转发代理，
 *      只有在档位是 fastmode 且模型属于 7 个 TeamoRouter GPT 白名单时，才在请求体最外层
 *      写入 `service_tier: "fast"`；详见 README「Fast Mode」。
 *   1. 客户端把档位写进本插件的 volatile Config（`speedTier`，走 `ctx.remote.settings`），
 *      volatile 写不会重挂插件、立即对运行中的实例可见；
 *   2. 宿主读这个档位，注入一段系统提示词（减少思考=少调工具、少来回；没有思考=最多一两次调用，
 *      能答就答），并在 `tools/post-execute` 里对**本轮工具调用次数**做预算提醒（越界时提示模型收尾）。
 *
 * 三条纪律（沿用 DSH 生态里已被事故验证过的形状）：
 *   1. **apply() 绝不抛错**：任何异常只写日志。宿主半边失败不该拖垮宿主，更不该让客户端控件消失。
 *   2. **不声明不会存在的服务**：`systemPrompt` 用 `ctx.inject` 可选等待，事件监听只在 apply 内注册。
 *   3. **不打日志噪音**：只在 bundle 缺失或配置通道异常时写一行。
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";
import { FAST_MODE_TIER, ensureFastProxy } from "./fast-proxy.js";

const PACKAGE_ID = "dsh-effort-slider-pro";
/** 本插件在 profile 里的条目 id；`dsh-settings` 用它当命名空间（与 cordis.patch.yml 的 `id` 一致）。 */
const SETTINGS_ENTRY_ID = "effort-slider-pro";
/** 五档，顺序即「标准 → Fast Mode（原生快速通道）→ 减少思考 → 没有思考 → Ultra（小组讨论）」。 */
const TIERS = ["standard", FAST_MODE_TIER, "fast", "ultrafast", "ultra"];

/** 小组讨论：侧边栏「更多」里的入口 + 一个 main 面板；开关/人数/精度都写 volatile Config。 */
const DISCUSSION_PANEL_KEY = "effort-slider-pro-discussion";
/** 普通模式的成员候选前缀：免费模型插件注册的两个 route。 */
const DISCUSSION_FREE_PREFIX = "our-free-model";
/** 自己回调里再调 llm.stream 的标记；带标记的请求必须原样放行，否则无限递归。 */
const DISCUSSION_MARK = Symbol.for("dsh-effort-slider-pro.discussion-call");
/** 每个成员回答的 token 上限；主持人沿用请求本身的 maxTokens。 */
const DISCUSSION_MEMBER_MAX_TOKENS = 700;
/** 成员观点写进 reasoning 块时单条截断（字符），避免把界面撑爆。 */
const DISCUSSION_QUOTE_LIMIT = 1200;
/** 成员失败后的冷却时间：这段时间内不再把它排进小组，避免每轮都刷一屏失败。 */
const MEMBER_COOLDOWN_MS = 10 * 60 * 1000;
/** provider\u0000model -> { until, reason } */
const memberHealth = new Map();
function memberKeyOf(entry) {
  return String(entry?.provider ?? "") + "\u0000" + String(entry?.model ?? "");
}
function isMemberCooling(entry, nowMs) {
  const state = memberHealth.get(memberKeyOf(entry));
  if (state === undefined) return false;
  return state.until > (typeof nowMs === "number" ? nowMs : Date.now());
}
function markMemberFailed(entry, reason) {
  try {
    memberHealth.set(memberKeyOf(entry), {
      until: Date.now() + MEMBER_COOLDOWN_MS,
      reason: String(reason || "空回答").slice(0, 200),
    });
  } catch {
    /* 台账只影响排班，写不进去也不该影响本轮讨论 */
  }
}
function markMemberHealthy(entry) {
  try {
    memberHealth.delete(memberKeyOf(entry));
  } catch {
    /* 同上 */
  }
}
function coolingReasonOf(entries) {
  for (const entry of entries) {
    const state = memberHealth.get(memberKeyOf(entry));
    if (state !== undefined && state.until > Date.now()) return state.reason;
  }
  return "";
}
/** 普通精度最多 20 人；高精度走付费线路，最多 6 人。 */
const DISCUSSION_SIZE_MAX = 20;
const DISCUSSION_HIGH_MAX = 6;

/** Ultra 交给 Agent Teams 时，最多派几个 teammate（团队服务本身上限 16，这里按讨论人数截断）。 */
const TEAM_SIZE_MAX = 6;
/** Ultra 走团队模式时注入的协作指令段落（排在「少调工具」那段之后）。 */
const TEAM_SECTION_NAME = "effort-slider-pro:team-mode";
const TEAM_SECTION_ORDER = 10151;

/** 每轮工具调用预算：[温和提醒阈值, 收尾阈值]。按档位收紧。 */
const BUDGETS = {
  fast: [6, 10],
  ultrafast: [3, 6],
};

/**
 * 「没有思考」档下模型能看到的工具：写文本文件 + 搜索资料 + 抓网页。
 * 其余工具（bash / read / edit / grep / 子代理 / 待办 …）在没有思考档里直接不可见。
 */
const ULTRAFAST_TOOLS = ["write", "web_search", "web_fetch"];

/** 只在「减少思考 / 没有思考」档注入的系统提示词段落名与排序位置（紧跟在 Harness 自己的 web 段落之后）。 */
const SECTION_NAME = "effort-slider-pro:speed-mode";
const SECTION_ORDER = 10150;

// ── schemastery（vendored）───────────────────────────────────────────────
// 宿主需要真正的 schemastery schema 才能让 volatile Config 被 `dsh-settings` 表单接纳
// （它按 `schema.meta.volatile` / `schema.dict` / `schema.toJSON()` 投影表单）。这里用
// 包内 vendored 副本（MIT，见 vendor/README.md），用绝对 URL 动态加载：加载失败时
// Config 退化为 undefined —— 插件照常工作，只是档位只能在客户端显示、不会落到请求上。
let z = null;
try {
  const mod = await import(new URL("../vendor/schemastery.mjs", import.meta.url).href);
  const candidate = mod && mod.default ? mod.default : mod;
  if (candidate && typeof candidate.object === "function" && typeof candidate.union === "function") z = candidate;
} catch {
  z = null;
}

/** 速度档 Config：唯一的字段是 volatile，客户端写它 = Live 更新，不重挂插件。 */
export const Config = z
  ? z.object({
    speedTier: z.union(TIERS.map((tier) => z.const(tier))).volatile().default("standard"),
    // 默认开：Ultra 档选中即讨论；想彻底关掉可以把这里改成 false（或取消勾选后再重装）。
    discussionEnabled: z.boolean().volatile().default(true),
    discussionSize: z.number().volatile().default(4),
    discussionMode: z.union([z.const("normal"), z.const("high")]).volatile().default("normal"),
    discussionForce: z.boolean().volatile().default(true),
  })
  : undefined;

export const name = PACKAGE_ID;

/**
 * 静态核对客户端产物：只读文件、查关键标志，**不执行**产物。
 * 任何问题只告警，绝不阻断启动（这份产物坏了，坏的也只是那一块控件）。
 */
function auditClientBundle(log) {
  try {
    const bundle = readFileSync(fileURLToPath(new URL("./client.js", import.meta.url)), "utf8");
    const problems = [];
    if (!bundle.includes(`id: "${PACKAGE_ID}"`) && !bundle.includes(`id:"${PACKAGE_ID}"`)) problems.push("bundle id 不匹配");
    if (!bundle.includes("__ModuleLoader__.load")) problems.push("不是模块加载器 bundle");
    if (!bundle.includes("return module.exports")) problems.push("工厂没有交出 exports");
    if (!bundle.includes("conversation.input.right")) problems.push("没有声明目标插槽");
    if (!/exports\.apply\s*=/.test(bundle)) problems.push("没有导出 apply");
    // 合并后的产物同时带回两样东西：速度档滑条（ces-speed__slider）与小组讨论面板（ces-disc）。
    if (!bundle.includes("ces-speed__slider")) problems.push("没有速度档滑条");
    if (!bundle.includes("remote.settings")) problems.push("没有同步宿主档位的通道");
    if (!bundle.includes("sidebar.panellist.actions")) problems.push("没有侧边栏「更多」入口");
    // 面板自己的条目 id 跟着新包名走，但样式前缀是 ces-disc；认一个就算有面板。
    if (!bundle.includes("ces-disc") && !bundle.includes(DISCUSSION_PANEL_KEY)) problems.push("没有小组讨论面板");
    if (problems.length > 0) {
      log(`客户端产物 lib/client.js 检查未通过（界面可能不会出现控件）：${problems.join("；")}`);
      return;
    }
    log(`客户端产物 lib/client.js 就绪（${Buffer.byteLength(bundle, "utf8")} 字节，静态检查通过）`);
  } catch (error) {
    log(`客户端产物 lib/client.js 不可读（界面不会出现控件）：${String(error)}`);
  }
}

/** 深冻结（注入的上下文会被写进 session log，必须不可变）。 */
function deepFreeze(value) {
  if (value === null || typeof value !== "object") return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

/** 造一条注入的 user 消息（与 `dsh-repeat-tool-reminder` 同一形状）。 */
function createNotice(text, summary) {
  return deepFreeze({
    id: randomUUID(),
    role: "user",
    content: [{ type: "text", text }],
    source: { kind: PACKAGE_ID, form: "notice", summary },
  });
}

/** 「减少思考」档的系统提示词段落。`standard` 返回空串 —— 空段落会被 assembly 丢掉。 */
function promptText(tier) {
  if (tier === "fast") {
    return [
      "## Speed mode: fast",
      "The user selected the fast speed mode. Optimize for latency, not for completeness.",
      "- Prefer answering from what you already know and from results already returned earlier in this turn.",
      "- Batch independent reads, searches and shell commands into a single call when the tool accepts it; never re-run a call whose result you already have.",
      "- Skip optional verification, previews, and exploratory reads unless the answer would otherwise be wrong.",
      "- Keep the final answer concise.",
    ].join("\n");
  }
  if (tier === "ultrafast") {
    return [
      "## Speed mode: ultrafast",
      "The user selected the ultrafast speed mode. Tool use must stay minimal.",
      "- Make at most one or two tool calls for this turn.",
      "- Never re-read a file or re-run a command whose output you already have; when a file is needed, read only the specific range required.",
      "- Answer as soon as the evidence is sufficient, and state any remaining uncertainty instead of gathering more.",
      "- In this mode the tool set is cut down to writing text files, searching the web, and fetching a page. Plan around that: reason from what you know and from the results you already have; do not wait for tools that are not offered.",
    ].join("\n");
  }
  return "";
}

/** 一次工具调用后的预算提醒文案；未到阈值返回 undefined。 */
function budgetNotice(tier, count) {
  const budget = BUDGETS[tier];
  if (!budget) return undefined;
  const [gentle, firm] = budget;
  const label = tier === "ultrafast" ? "Ultrafast" : "Fast";
  if (count === gentle) {
    return createNotice(
      `${label} mode budget: you have made ${count} tool calls this turn. Finish with the evidence you already have; call another tool only if the current answer would be wrong without it.`,
      `${label} mode · ${count} tool calls`,
    );
  }
  if (count === firm) {
    return createNotice(
      `${label} mode budget reached: ${count} tool calls this turn. Answer now with what you already have and name any remaining uncertainty instead of gathering more evidence.`,
      `${label} mode · ${count} tool calls · wrap up`,
    );
  }
  return undefined;
}

// ── 小组讨论 ─────────────────────────────────────────────────────────────

/** 从 volatile Config 读讨论设置；任何异常一律回落到「关闭」。 */
function readDiscussion(config) {
  const read = (field, fallback) => {
    try {
      const ref = config?.[field];
      const value = ref && typeof ref.get === "function" ? ref.get() : ref;
      return value === undefined || value === null ? fallback : value;
    } catch {
      return fallback;
    }
  };
  const rawSize = Number(read("discussionSize", 4));
  const mode = read("discussionMode", "normal") === "high" ? "high" : "normal";
  const cap = mode === "high" ? DISCUSSION_HIGH_MAX : DISCUSSION_SIZE_MAX;
  const size = Number.isFinite(rawSize) ? Math.min(Math.max(Math.round(rawSize), 2), cap) : 4;
  return {
    enabled: read("discussionEnabled", false) === true,
    size,
    mode,
    force: read("discussionForce", true) === true,
  };
}

/** 从 volatile Config 读当前速度档；非法/缺失一律回落到 standard。 */
function readSpeedTier(config) {
  try {
    const ref = config?.speedTier;
    const value = ref && typeof ref.get === "function" ? ref.get() : ref;
    return TIERS.includes(value) ? value : "standard";
  } catch {
    return "standard";
  }
}

function isFreeRoute(provider) {
  return typeof provider === "string" && provider.indexOf(DISCUSSION_FREE_PREFIX) === 0;
}

/**
 * 挑小组成员：高精度=所有在跑的模型，普通=免费模型 route。
 * 先每个 provider 各取一个（跨供应商才有讨论价值），再轮转补足到 size。
 */
function pickMembers(entries, size, mode) {
  if (!Array.isArray(entries) || entries.length === 0) return [];
  const all = entries.filter((entry) => entry && typeof entry.provider === "string" && typeof entry.model === "string");
  const preferred = mode === "high" ? all : all.filter((entry) => isFreeRoute(entry.provider));
  const pool = preferred.length >= 2 ? preferred : all;
  const byProvider = new Map();
  for (const entry of pool) {
    const list = byProvider.get(entry.provider) || [];
    list.push(entry);
    byProvider.set(entry.provider, list);
  }
  // 人数可以多于可选模型（普通精度最多 20 人）：按轮次循环复用模型，
  // 每个成员用不同的温度与序号提示词拉开视角，避免 20 个成员说同一句话。
  const picked = [];
  const cycle = pool.slice();
  for (let index = 0; picked.length < size && cycle.length > 0; index += 1) {
    picked.push(cycle[index % cycle.length]);
  }
  return picked;
}

/** 取最后一条用户消息的纯文本（只读，不构造消息，避免污染 session log）。 */
function lastUserText(messages) {
  if (!Array.isArray(messages)) return "";
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    const message = messages[i];
    if (!message || message.role !== "user") continue;
    const blocks = Array.isArray(message.content) ? message.content : [];
    const text = blocks
      .filter((block) => block && block.type === "text" && typeof block.text === "string")
      .map((block) => block.text)
      .join("\n")
      .trim();
    if (text) return text;
  }
  return "";
}

function memberSystemPrompt(seat, assignment) {
  const who = Number.isFinite(seat) ? "你是「小组讨论」中的第 " + (seat + 1) + " 号成员。" : "你是「小组讨论」中的一名成员。";
  const lines = [who + "这一轮你只负责被分到的那一块，不要替别人答。"];
  if (assignment) {
    lines.push("- 你的角色：" + assignment.role);
    lines.push("- 你负责的部分：" + assignment.task);
    lines.push("- 只输出这一部分的结论；需要时给出关键事实、数字或步骤，不要重复其他成员的职责范围。");
  } else {
    lines.push("- 请独立分析用户的问题，给出你自己的判断。");
    lines.push("- 和其他成员用同一个模型时，请主动从不同角度切入（可行性 / 风险 / 成本 / 用户价值），避免重复别人会说的话。");
  }
  lines.push("- 不要调用工具，不要反问，直接给结论。");
  lines.push("- 控制在 6 到 10 句话；必要时用要点。");
  lines.push("- 对不确定的事实明确说明不确定，不要编造。");
  lines.push("- 不要提及「其他成员」「讨论流程」等元信息。");
  return lines.join("\n");
}

/**
 * Lead 分工：在成员动手之前，让当前模型把问题拆成 N 块，每块写清「角色 + 负责什么」。
 * 返回 `[{role, task}]`（长度 = 成员数）；任何一步不靠谱就返回 null —— 退化成「各自独立作答」，
 * 绝不让分工失败拖垮整轮讨论。
 */
async function planAssignments(scope, options, members, signal) {
  const seats = members.map((member, index) => index + 1 + ". " + (member.name || member.model)).join("\n");
  const system = [
    "你是「小组讨论」的主持人（Lead）。成员动手之前，请你先分工。",
    "成员名单：",
    seats,
    "要求：",
    "- 只输出一个 JSON 数组，长度与成员数一致；每个元素形如 {\"role\": \"角色名\", \"task\": \"这个成员负责回答什么、产出什么\"}。",
    "- 分工互相独立、可并行：不要两个人做同一件事；能直接答的小问题也要拆出角度（事实核对 / 方案设计 / 风险与成本 / 落地步骤 …）。",
    "- 每个 task 一句话写清范围与交付物；不要写「你来回答这个问题」这种空话。",
    "- 角色名 4 到 8 个字，与用户语言一致。",
    "- 不要输出 JSON 以外的任何文字。",
  ].join("\n");
  let text = "";
  try {
    const stream = await openCall(scope, {
      provider: options.provider,
      model: options.model,
      messages: options.messages,
      sessionId: options.sessionId,
      system,
      maxTokens: 700,
      temperature: 0.2,
      signal,
      [DISCUSSION_MARK]: true,
    });
    for await (const chunk of stream) {
      if (!chunk) continue;
      if (chunk.type === "text-delta") text += chunk.text || "";
      else if (chunk.type === "block-end" && chunk.block && chunk.block.type === "text") text = chunk.block.text || text;
    }
  } catch {
    return null;
  }
  return parseAssignments(text, members.length);
}

/** 从模型输出里抠出分工数组；形状不对就返回 null（调用方会退化成无分工模式）。 */
function parseAssignments(text, count) {
  const raw = String(text || "");
  const start = raw.indexOf("[");
  const end = raw.lastIndexOf("]");
  if (start < 0 || end <= start) return null;
  let parsed;
  try {
    parsed = JSON.parse(raw.slice(start, end + 1));
  } catch {
    return null;
  }
  if (!Array.isArray(parsed)) return null;
  const out = [];
  for (let index = 0; index < count; index += 1) {
    const item = parsed[index];
    if (!item || typeof item !== "object") return null;
    const role = typeof item.role === "string" ? item.role.trim() : "";
    const task = typeof item.task === "string" ? item.task.trim() : "";
    if (role.length === 0 || task.length === 0) return null;
    out.push({ role: role.slice(0, 40), task: task.slice(0, 200) });
  }
  return out;
}

/**
 * 子调用里的模型有时会把「工具调用」当文本打印出来（DSML 标记那种），它不是给用户看的正文。
 * 这里按行丢掉带标记的内容；真正的工具调用走 chunk 层的 tool-call-delta，不受影响。
 */
function cleanToolMarkup(text) {
  if (!text || text.indexOf("DSML") < 0) return text;
  const kept = [];
  for (const line of text.split("\n")) {
    if (line.indexOf("DSML") < 0) kept.push(line);
  }
  return kept.join("\n").replace(/[ \t]{2,}/g, " ").trim();
}

function moderatorSystemPrompt(answers, assignments) {
  const body = answers
    .map((answer, index) => {
      const text = answer.text.trim();
      const name = answer.member.name || answer.member.model;
      if (!text) return "";
      return "### 成员 " + (index + 1) + "（" + name + "）\n" + text;
    })
    .filter((item) => item.length > 0)
    .join("\n\n");
  const plan = Array.isArray(assignments)
    ? assignments.map((assignment, index) => index + 1 + ". " + assignment.role + "：" + assignment.task).join("\n")
    : "";
  return [
    "你是「小组讨论」的主持人。各成员已经按你的分工各自完成了一块，请把它们综合成**一个**最终答案。",
    "- 先把各块拼成一份完整回答：分工里没覆盖到的关键点，你自己补上。",
    "- 一致的部分合并，分歧处给出你的取舍和理由。",
    "- 不要复述「成员 1 说……」这类过程描述，也不要输出成员列表。",
    "- 保留成员提出的有用事实与注意事项；明显错误的地方直接纠正。",
    "- 用与用户语言一致的语言作答。",
    "- 如果这轮确实需要读文件 / 跑命令 / 查资料，就直接调用工具（会真的执行），不要把工具调用写成文字、更不要打印 DSML 之类的调用标记。",
    plan ? "本次分工：\n" + plan : "",
    "",
    "成员产出：",
    body,
  ].filter((line) => line !== "").join("\n");
}

// ── Agent Teams 联动 ─────────────────────────────────────────────────────
// 「智能体团队」插件（dsh-experimental-agent-team + tool + client）在宿主提供
// `ctx.agentTeams`，并在每个 Agent 作用域里注册 spawn_teammate / send_message /
// team_task_* 等工具。Ultra 检测到它就交给它接管；没装（或只装了服务没装工具包）
// 就退回本插件的内置多模型讨论 —— 两条路都能出答案，不会因为对方面插件缺席而空转。

/** 从上下文里安全地取一个服务：服务没提供就返回 null，绝不抛。 */
function serviceOf(scope, name) {
  try {
    const reflect = scope && scope.reflect;
    if (!reflect || typeof reflect.get !== "function") return null;
    return reflect.get(name) || null;
  } catch {
    return null;
  }
}

/** 会话 id → 活着的 Agent；团队服务的方法都要真实 Agent 做凭证，拿不到就返回 null。 */
function agentOf(scope, sessionId) {
  try {
    const agents = serviceOf(scope, "agents");
    if (agents === null || typeof agents.get !== "function") return null;
    if (typeof sessionId !== "string" || sessionId.length === 0) return null;
    return agents.get(sessionId) || null;
  } catch {
    return null;
  }
}

/** 这个 Agent 是不是子智能体（teammate / 子代理）：有父会话就算。
 *
 * 讨论只在主会话这一层跑：teammate 自己的那一轮同样会经过 llm/stream，
 * 不挡的话每个成员都会再开一场讨论，递归下去会指数级烧钱。
 */
function isChildAgent(agent) {
  try {
    const header = agent && agent.session && agent.session.header;
    return !!(header && header.parentSession);
  } catch {
    return false;
  }
}

/** 这个 Agent 的团队工具在不在：只装服务不装工具包时，模型没法 spawn，讨论会变哑巴。
 *
 * 注意 tools.get(name, scope) 的第二个参数：省略它只会查**全局**工具表，
 * 而团队工具（spawn_teammate / send_message / team_task_create）是注册在
 * **Agent 作用域**里的 —— 不传 agent 会永远查不到，Ultra 就会一直退回内置讨论。
 */
function hasTeamTools(agent) {
  try {
    const tools = agent && agent.ctx && agent.ctx.tools;
    if (!tools || typeof tools.get !== "function") return false;
    return (
      tools.get("spawn_teammate", agent) !== undefined ||
      tools.get("send_message", agent) !== undefined ||
      tools.get("team_task_create", agent) !== undefined
    );
  } catch {
    return false;
  }
}

/** Ultra 走团队模式时给 Lead 的协作指令（只在 Ultra + 团队可用时注入）。 */
function teamPromptText(size) {
  return [
    "Ultra 协作模式：本次会话装了「智能体团队」（Agent Teams），你是 Team Lead。",
    "- Ultra 档默认就是要协作：**除非这一问一句话就能答完**（纯事实问答、单步改动），否则这一轮必须至少 spawn 1 个 teammate 再收拢，不要自己一个人从头做到底。",
    "- 最多拆成 " + size + " 块彼此独立的工作；用 spawn_teammate 给每块起一个 teammate（小写连字符名字），**它的 prompt 里必须写清：负责什么、产出什么、不要碰谁的部分**；再用 team_task_create 建共享任务并指派 owner。",
    "- 动手前先看一眼现场：list_agents / team_task_list 里已有的 member 与任务优先复用，不要重复派同一个活。",
    "- 后续要追加要求就用 send_message 发给对应 teammate（点名说清改哪一块），不要广播同一段话。",
    "- 派完活用 wait_agent 等结果（不要反复轮询 list_agents）；有结果就收拢。",
    "- 只有一件事不要拆：用户要的那个最终答案。",
    "- 最后只输出一份综合答案；成员各自的原始结论不必复述，但分歧与取舍要写清楚。",
    "- 与用户同语言作答。",
  ].join("\n");
}

/**
 * Ultra 交给 Agent Teams 时的回答流：先把团队现场（成员 / 任务板）写进可折叠的推理块，
 * 再把这一轮原样交给官方流 —— 由 Lead 用团队工具拆活、派单、汇总。
 */
async function* discussWithTeams(options, next, scope, teams, agent, config) {
  let roster = [];
  let tasks = [];
  try {
    roster = teams.listMembers(agent) || [];
  } catch {
    roster = [];
  }
  try {
    tasks = teams.listTasks(agent) || [];
  } catch {
    tasks = [];
  }
  const teammates = (Array.isArray(roster) ? roster : []).filter((row) => row && row.name !== "lead");
  const active = (Array.isArray(tasks) ? tasks : []).filter((row) => row && row.deleted !== true);
  const size = Math.min(Math.max(config.size || 4, 2), TEAM_SIZE_MAX);
  const head = [
    "Ultra · 智能体团队",
    teammates.length > 0
      ? "现有成员：" + teammates.map((row) => row.name + (row.status ? "（" + row.status + "）" : "")).join("、")
      : "还没有 teammate：这一轮会按需要创建。",
    active.length > 0 ? "共享任务：" + active.map((row) => row.title || row.id).join("、") : "共享任务板为空。",
    "本轮由 Lead 拆活派给 teammate，再把结果汇总成最终答案（最多 " + size + " 名成员）。",
  ].join("\n");
  yield { type: "block-start", index: 0, blockType: "reasoning" };
  yield { type: "reasoning-delta", index: 0, text: head + "\n" };
  yield { type: "block-end", index: 0, block: { type: "reasoning", text: head } };
  yield* shiftStream(next(), 1);
}

/**
 * 打开一次子调用。优先走适配器自己的 prepareCall —— 与会话主循环同一条路径，
 * 免费模型插件需要在 prepareCall 里冻结「车道 / 档位 / quota」，绕过它就容易拿到空结果。
 * 适配器没有 prepareCall（或它抛错）时退回 llm.stream。
 */
async function openCall(scope, request, signal) {
  try {
    if (scope.llm && typeof scope.llm.prepareCall === "function") {
      const prepared = await scope.llm.prepareCall(
        { provider: request.provider, model: request.model, reasoningEffort: request.reasoningEffort },
        signal,
      );
      if (prepared && typeof prepared.stream === "function") return prepared.stream(request);
    }
  } catch {
    /* 不回退就丢信息，静默走 llm.stream */
  }
  return scope.llm.stream(request);
}

/** 把一次失败压成一句人话：优先用上游给的失败原因，其次才是 kind。 */
function formatFailure(reason) {
  if (!reason || typeof reason !== "object") return "未知原因";
  const failure = reason.failure;
  if (failure && typeof failure === "object") {
    const message = typeof failure.message === "string" ? failure.message : "";
    const code = typeof failure.code === "string" ? failure.code : "";
    if (message && code) return message + "（" + code + "）";
    if (message) return message;
    if (code) return code;
  }
  return typeof reason.kind === "string" ? reason.kind : "未知原因";
}

/** 跑一个成员，返回它的完整文本；流里的失败只记录，不抛给调用方。 */
async function runPanel(scope, member, messages, signal, index, assignment, optionsSessionId) {
  let text = "";
  let failure;
  const seat = Number.isFinite(index) ? index : 0;
  const stream = await openCall(scope, {
    provider: member.provider,
    model: member.model,
    messages,
    sessionId: optionsSessionId,
    system: memberSystemPrompt(seat, assignment),
    // 同一模型被复用时，用温度拉开一点差异；首个成员保持低温求稳。
    temperature: seat === 0 ? 0.3 : 0.3 + ((seat % 5) + 1) * 0.12,
    maxTokens: DISCUSSION_MEMBER_MAX_TOKENS,
    signal,
    [DISCUSSION_MARK]: true,
  });
  for await (const chunk of stream) {
    if (!chunk) continue;
    if (chunk.type === "text-delta") text += chunk.text || "";
    else if (chunk.type === "block-end" && chunk.block && chunk.block.type === "text") text = chunk.block.text || text;
    else if (chunk.type === "finish" && chunk.reason && (chunk.reason.kind === "error" || chunk.reason.kind === "aborted")) {
      failure = formatFailure(chunk.reason);
    }
  }
  return { text: text.trim(), failure };
}

/** 列出所有可当成员的 (provider, model)；单个 provider 失败就当它没有模型。 */
async function listCandidates(scope) {
  let providers = [];
  try {
    providers = scope.llm.listProviders();
  } catch {
    providers = [];
  }
  const entries = [];
  for (const provider of Array.isArray(providers) ? providers : []) {
    if (!provider || typeof provider.id !== "string") continue;
    let models = [];
    try {
      models = await scope.llm.listModels(provider.id);
    } catch {
      models = [];
    }
    for (const model of Array.isArray(models) ? models : []) {
      if (!model || typeof model.id !== "string") continue;
      entries.push({ provider: provider.id, model: model.id, name: model.name || model.id });
    }
  }
  return entries;
}

/**
 * 把官方流的块索引整体后移：我们已经在 index 0 发了推理块，
 * 退回官方流时不能再从 index 0 开始，否则两个块会撞在同一个槽位上。
 */
async function* shiftStream(stream, delta) {
  for await (const chunk of stream) {
    if (chunk && typeof chunk.index === "number") yield { ...chunk, index: chunk.index + delta };
    else yield chunk;
  }
}

/**
 * 小组讨论的回答流：reasoning 块 = 成员观点（可折叠），text 块 = 主持人综合答案。
 * 成员全部失败时退回官方流，用户永远拿得到答案。
 */
async function* discuss(options, next, scope, config, log) {
  let candidates = [];
  try {
    candidates = await listCandidates(scope);
  } catch {
    candidates = [];
  }
  const alive = candidates.filter((entry) => !isMemberCooling(entry));
  let members = [];
  try {
    members = pickMembers(alive.length >= 2 ? alive : candidates, config.size, config.mode);
  } catch {
    members = [];
  }
  if (members.length < 2) {
    yield* next();
    return;
  }
  if (alive.length < 2) {
    /* 可选成员刚刚全部失败过：与其再刷一屏「没有产出」，不如这轮直接正常回答。 */
    const why = coolingReasonOf(candidates) || "上游不可用";
    if (typeof log === "function") log("[dsh-effort-slider-pro] 小组讨论本轮跳过（成员全部在冷却）：" + why);
    const note = "小组讨论本轮跳过：可选成员刚刚都失败过（" + why + "），" + Math.round(MEMBER_COOLDOWN_MS / 60000) + " 分钟内不再重试它们。\n";
    yield { type: "block-start", index: 0, blockType: "reasoning" };
    yield { type: "reasoning-delta", index: 0, text: note };
    yield { type: "block-end", index: 0, block: { type: "reasoning", text: note } };
    yield* shiftStream(next(), 1);
    return;
  }

  let reasoning = "";
  const progress = (text) => {
    reasoning += text;
    return { type: "reasoning-delta", index: 0, text };
  };

  yield { type: "block-start", index: 0, blockType: "reasoning" };
  yield progress("小组讨论 · " + members.length + " 名成员\n" + members.map((member, index) => (index + 1) + ". " + member.name).join("\n") + "\n\n");

  /* 第一步：Lead 分工（多一次模型调用；失败就退化成「各自独立作答」）。 */
  const assignments = await planAssignments(scope, options, members, options.signal);
  if (assignments) {
    yield progress("Lead 分工：\n" + assignments.map((assignment, index) => (index + 1) + ". " + assignment.role + " — " + assignment.task).join("\n") + "\n\n");
  }

  const answers = [];
  let firstFailure = "";
  try {
    const results = await Promise.all(
      members.map(async (member, index) => {
        try {
          const result = await runPanel(scope, member, options.messages, options.signal, index, assignments ? assignments[index] : null, options.sessionId);
          return { member, text: result.text, failure: result.failure, fallback: false };
        } catch (error) {
          return { member, text: "", failure: String(error), fallback: false };
        }
      }),
    );
    /* 免费车道经常整条掉线：某个成员没产出时，用当前会话的模型补这个座位，
       保证 Ultra 至少还能凑出真正的多方观点，而不是清一色的「没有产出」。 */
    for (let index = 0; index < results.length; index += 1) {
      const result = results[index];
      if (result.text) continue;
      if (result.member.provider === options.provider && result.member.model === options.model) continue;
      try {
        const retry = await runPanel(
          scope,
          { provider: options.provider, model: options.model, name: options.model },
          options.messages,
          options.signal,
          index,
          assignments ? assignments[index] : null,
          options.sessionId,
        );
        if (retry.text) {
          result.text = retry.text;
          result.fallback = true;
          if (typeof log === "function") {
            log("[dsh-effort-slider-pro] 成员 " + result.member.name + " 没有产出（" + String(result.failure || "空回答") + "），已用当前模型补位。");
          }
        }
      } catch (error) {
        if (!result.failure) result.failure = String(error);
      }
    }
    for (let index = 0; index < results.length; index += 1) {
      const result = results[index];
      // 注意：补位成功后 result.text 非空，但那个答案不是这名成员产出的 ——
      // 仍然算它失败，否则补位会把「老是掉线」的成员伪装成健康成员，下一轮继续排它。
      if (result.text && result.fallback !== true) markMemberHealthy(result.member);
      else markMemberFailed(result.member, result.failure);
      answers.push({ member: result.member, text: result.text });
      if (!result.text && !firstFailure) firstFailure = String(result.failure || "空回答");
      const raw = result.text || "（没有产出：" + String(result.failure || "空回答") + "）";
      const quoted = raw.length > DISCUSSION_QUOTE_LIMIT ? raw.slice(0, DISCUSSION_QUOTE_LIMIT) + "…" : raw;
      const shortReason = result.failure ? String(result.failure).slice(0, 160) : "";
      const note = result.fallback ? "（当前模型补位" + (shortReason ? "；原因：" + shortReason : "") + "）" : "";
      yield progress("▸ " + (index + 1) + " · " + result.member.name + note + "\n" + quoted + "\n");
    }
  } catch (error) {
    yield progress("成员调用失败：" + String(error) + "\n");
  }

  if (answers.every((answer) => !answer.text)) {
    if (typeof log === "function") log("[dsh-effort-slider-pro] 本轮讨论全员没有产出：" + String(firstFailure || "未知原因"));
    yield progress("\n全部成员都没有产出：" + String(firstFailure || "未知原因") + "。这一轮退回普通回答。\n");
    yield { type: "block-end", index: 0, block: { type: "reasoning", text: reasoning } };
    yield* shiftStream(next(), 1);
    return;
  }

  yield { type: "block-end", index: 0, block: { type: "reasoning", text: reasoning } };

  const joined = answers
    .filter((answer) => answer.text)
    .map((answer) => "**" + answer.member.name + "**\n" + answer.text)
    .join("\n\n");

  let finalText = "";
  let usage;
  let sawToolCall = false;
  let textOpen = false;
  const openText = function* () {
    if (textOpen) return;
    textOpen = true;
    yield { type: "block-start", index: 1, blockType: "text" };
  };
  try {
    const stream = await openCall(scope, {
      provider: options.provider,
      model: options.model,
      messages: options.messages,
      sessionId: options.sessionId,
      system: moderatorSystemPrompt(answers, assignments),
      maxTokens: options.maxTokens,
      temperature: options.temperature,
      tools: options.tools,
      toolHistory: options.toolHistory,
      signal: options.signal,
      [DISCUSSION_MARK]: true,
    });
    for await (const chunk of stream) {
      if (!chunk) continue;
      if (chunk.type === "usage") {
        usage = chunk.usage;
        continue;
      }
      if (chunk.type === "finish") continue;
      if (chunk.type === "text-delta") {
        const piece = cleanToolMarkup(chunk.text || "");
        if (!piece) continue;
        yield* openText();
        finalText += piece;
        yield { type: "text-delta", index: 1, text: piece };
        continue;
      }
      if (chunk.type === "tool-call-delta") {
        sawToolCall = true;
        yield { ...chunk, index: chunk.index + 2 };
        continue;
      }
      if (chunk.type === "block-start") {
        if (chunk.blockType === "text") continue;
        if (chunk.blockType === "tool-call") sawToolCall = true;
        yield { ...chunk, index: chunk.index + 2 };
        continue;
      }
      if (chunk.type === "block-end") {
        if (chunk.block && chunk.block.type === "text") {
          const whole = cleanToolMarkup(chunk.block.text || "");
          if (whole && finalText.length === 0) {
            yield* openText();
            finalText = whole;
            yield { type: "text-delta", index: 1, text: whole };
          }
          continue;
        }
        if (chunk.block && chunk.block.type === "tool-call") sawToolCall = true;
        yield { ...chunk, index: chunk.index + 2 };
        continue;
      }
      /* reasoning-delta 等其余块：成员观点已经写在 index 0，不重复 */
    }
  } catch (error) {
    if (joined.length === 0 && !sawToolCall) {
      yield* shiftStream(next(), 1);
      return;
    }
    finalText = joined;
  }

  if (finalText.length === 0 && !sawToolCall) finalText = joined;
  if (finalText.length > 0) {
    yield* openText();
    yield { type: "block-end", index: 1, block: { type: "text", text: finalText } };
  }
  if (usage) yield { type: "usage", usage };
  yield { type: "finish", reason: sawToolCall ? { kind: "tool-calls" } : { kind: "stop" } };
}

/**
 * 注册 Ultra 的团队协作指令：装了 Agent Teams 时，Ultra 这一档让 Lead 拆活派单。
 * 没装团队服务就返回空串（空段落会被提示词装配丢掉），行为与升级前完全一致。
 */
function installTeamSection(ctx, log, readConfig) {
  const register = (scope) => {
    scope.systemPrompt.section({
      name: TEAM_SECTION_NAME,
      order: TEAM_SECTION_ORDER,
      text: () => {
        let raw;
        let tier;
        try {
          raw = readConfig();
          tier = readSpeedTier(raw);
        } catch {
          return "";
        }
        if (tier !== "ultra") return "";
        if (serviceOf(scope, "agentTeams") === null) return "";
        let size = 4;
        try {
          size = readDiscussion(raw).size;
        } catch {
          size = 4;
        }
        return teamPromptText(Math.min(Math.max(size, 2), TEAM_SIZE_MAX));
      },
    });
  };
  try {
    if (typeof ctx?.inject === "function") ctx.inject(["systemPrompt"], register);
    else register(ctx);
  } catch (error) {
    log("智能体团队协作指令未注册（Ultra 仍用内置讨论）：" + String(error));
  }
}

/**
 * 注册小组讨论：拦 llm/stream，把一次普通请求换成「N 个成员并行 → 主持人综合」。
 * 只拦主请求（带 purpose 的压缩/标题请求放行），并且用 Symbol 标记自己的嵌套调用。
 */
function installDiscussion(ctx, log, readConfig) {
  const register = (scope) => {
    scope.on("llm/stream", (options, next) => {
      let config;
      let tier;
      try {
        const raw = readConfig();
        tier = readSpeedTier(raw);
        config = readDiscussion(raw);
      } catch {
        config = { enabled: false };
        tier = "standard";
      }
      /* 小组讨论就是「Ultra」这一档本身：不选 Ultra 就不讨论（开关仍是总闸，默认开）。 */
      if (tier !== "ultra" || !config.enabled) return next();
      if (!options || options[DISCUSSION_MARK] === true) return next();
      if (options.purpose === "compaction" || options.purpose === "session-title") return next();
      if (typeof options.provider !== "string" || typeof options.model !== "string") return next();
      /* 子智能体（teammate / 子代理）的请求原样放行：讨论只在主会话跑一次。 */
      const agent = agentOf(scope, options.sessionId);
      if (agent !== null && isChildAgent(agent)) return next();
      /* 强制讨论：Ultra + 总闸打开时，由宿主直接跑「成员讨论 → 主持人综合」，
         完全不等模型自觉 —— 模型没有「主动开启讨论」这种能力，只有宿主拦得住。 */
      if (config.force) return discuss(options, next, scope, config, log);
      /* 只有关掉「强制讨论」，才把 Ultra 优先交给 Agent Teams（提示词驱动）。 */
      const teams = serviceOf(scope, "agentTeams");
      if (teams !== null && typeof teams.listMembers === "function") {
        if (agent !== null && hasTeamTools(agent)) return discussWithTeams(options, next, scope, teams, agent, config);
      }
      return discuss(options, next, scope, config, log);
    });
  };
  try {
    if (typeof ctx.inject === "function") ctx.inject(["llm"], register);
    else register(ctx);
  } catch (error) {
    log("小组讨论没有注册：" + String(error));
  }
}
/**
 * 「没有思考」档：把每个活跃会话的工具表裁剪到 {@link ULTRAFAST_TOOLS}。
 *
 * 为什么要 per-agent：`tools.restrict()` 只接受**作用域上下文**（`agent.ctx`），
 * 在全局上下文上调它会直接抛错（"a context-global restriction would mask every agent"）。
 * 所以这里给每个 Agent 各挂一份 restriction，档位离开「没有思考」时再逐个摘掉。
 *
 * 档位变化的信号用宿主自己的 `settings/document-updated`（我们写 volatile Config 时
 * dsh-settings 会 emit 它，参数正是条目 id），不轮询、不新开高频定时器。
 */
function installToolRestriction(ctx, log, readTier) {
  /** agent → 摘除函数 */
  const restrictions = new Map();
  let warned = false;
  const warnOnce = (message) => {
    if (warned) return;
    warned = true;
    log(message);
  };

  function lift(agent) {
    if (!restrictions.has(agent)) return;
    const dispose = restrictions.get(agent);
    restrictions.delete(agent);
    try {
      dispose();
    } catch {
      /* 进程收尾时 agent 作用域可能已经先被拆掉了 */
    }
  }

  function enter(agent) {
    if (agent === undefined || agent === null) return;
    if (restrictions.has(agent)) return;
    let scoped;
    try {
      scoped = agent.ctx;
    } catch {
      scoped = undefined;
    }
    const tools = scoped && scoped.tools;
    if (!tools || typeof tools.restrict !== "function") {
      warnOnce("宿主没有可用的 tools 服务：没有思考档不裁剪工具");
      return;
    }
    let allow = [];
    try {
      allow = ULTRAFAST_TOOLS.filter((toolName) => {
        try {
          return tools.get(toolName, agent) !== undefined;
        } catch {
          return false;
        }
      });
    } catch {
      allow = [];
    }
    if (allow.length === 0) {
      warnOnce("写文件 / 搜索资料的工具一个都没注册：没有思考档不裁剪工具");
      return;
    }
    try {
      const dispose = tools.restrict({ allow });
      restrictions.set(agent, typeof dispose === "function" ? dispose : () => {});
    } catch (error) {
      warnOnce(`工具裁剪失败，没有思考档不会限制工具：${String(error)}`);
    }
  }

  function sync(agent) {
    let tier = "standard";
    try {
      tier = readTier();
    } catch {
      tier = "standard";
    }
    if (tier === "ultrafast") enter(agent);
    else lift(agent);
  }

  function syncAll() {
    let agents = [];
    try {
      agents = ctx && ctx.agents && typeof ctx.agents.list === "function" ? ctx.agents.list() : [];
    } catch {
      agents = [];
    }
    for (const agent of agents) sync(agent);
  }

  ctx.on("agent/created", (payload) => {
    sync(payload && payload.agent);
  });
  ctx.on("agent/disposed", (payload) => {
    lift(payload && payload.agent);
  });
  ctx.on("settings/document-updated", (ns) => {
    if (ns === SETTINGS_ENTRY_ID) syncAll();
  });
  // 启动时补一次：插件可能在会话之前就装好，也可能在会话之后被重载
  syncAll();

  /**
   * 每次发起模型调用前再同步一次档位。
   *
   * 「没有思考」的效果只属于**这一条消息**：用户切走档位后，下一条消息必须按新档位重新算，
   * 即使 `settings/document-updated` 没到也得放开 —— 否则 restriction 会一直扣着，
   * 不重启就再也调不了工具。
   */
  const syncBeforeCall = (scope, options) => {
    try {
      const agent = agentOf(scope, options && options.sessionId);
      if (agent !== null) sync(agent);
    } catch {
      /* 同步失败不影响这次调用 */
    }
  };
  try {
    const register = (scope) => {
      scope.on("llm/stream", (options, next) => {
        syncBeforeCall(scope, options);
        return next();
      });
    };
    if (typeof ctx?.inject === "function") ctx.inject(["llm"], register);
    else register(ctx);
  } catch (error) {
    log("工具裁剪的每次调用同步没挂上：" + String(error));
  }
}

/**
 * @param ctx 宿主 cordis 上下文
 * @param config 本插件的 Config 输出（未挂载 schemastery 时为 undefined）
 */
export function apply(ctx, config) {
  let log = (message) => {
    try {
      console.info(`[${PACKAGE_ID}] ${message}`);
    } catch {
      /* 连日志都不能抛 */
    }
  };

  try {
    const candidate = ctx?.logger;
    const sink = typeof candidate === "function" ? candidate(PACKAGE_ID) : candidate;
    log = (message) => {
      try {
        if (sink && typeof sink.info === "function") sink.info(`[${PACKAGE_ID}] ${message}`);
        else console.info(`[${PACKAGE_ID}] ${message}`);
      } catch {
        /* 连日志都不能抛 */
      }
    };
    auditClientBundle(log);
  } catch {
    /* 审计本身失败也必须让 apply 静默成功 */
  }

  /** 读取当前档位：volatile 引用每次读都是最新值；非法/缺失一律回落到 standard。 */
  function readTier() {
    return readSpeedTier(config);
  }

  // ── 通道 0：Fast Mode（原生 service_tier=fast）────────────────────────────
  // DSH 的 LLM 适配层不发 service_tier；由本地回环代理只对白名单内的 TeamoRouter 型号补上。
  // 启动时机在 index.js 被 HMR 重载后（客户端与设置持久化都在此模块之后加载）。
  try {
    Promise.resolve(ensureFastProxy({ readTier, log })).then((result) => {
      if (!result || result.ok !== true) log(`Fast Mode 本地代理未启动（快速通道暂不可用）：${result && result.error ? result.error : "unknown"}`);
    }).catch((error) => {
      log(`Fast Mode 本地代理异常（快速通道暂不可用）：${String(error)}`);
    });
  } catch (error) {
    log(`Fast Mode 本地代理初始化失败（其他速度档不受影响）：${String(error)}`);
  }

  // ── 通道 1：系统提示词段落（减少思考档才出现）───────────────────────────────
  try {
    const register = (scope) => {
      scope.systemPrompt.section({
        name: SECTION_NAME,
        order: SECTION_ORDER,
        text: () => promptText(readTier()),
      });
    };
    if (typeof ctx?.inject === "function") ctx.inject(["systemPrompt"], register);
    else register(ctx);
  } catch (error) {
    log(`系统提示词段落未注册（减少思考档不会影响提示词）：${String(error)}`);
  }

  // ── 通道 2：每轮工具调用预算提醒 ────────────────────────────────────────
  try {
    /** agent → 本轮已计数的工具调用次数 */
    const counts = new WeakMap();

    const observe = (exec) => {
      const tier = readTier();
      if (tier === "standard" || !exec || !exec.agent) return undefined;
      const next = (counts.get(exec.agent) || 0) + 1;
      counts.set(exec.agent, next);
      return budgetNotice(tier, next);
    };

    ctx.on("tools/post-execute", async (exec, _result, next) => {
      let notice;
      try {
        notice = observe(exec);
      } catch {
        notice = undefined;
      }
      const downstream = await next();
      if (!notice) return downstream;
      const prepend = (theirs) => [notice, ...(theirs || [])];
      if (downstream && downstream.kind === "block") {
        return { kind: "block", feedback: downstream.feedback, additionalContexts: prepend(downstream.additionalContexts) };
      }
      return { ...downstream, additionalContexts: prepend(downstream && downstream.additionalContexts) };
    });

    ctx.on("agent/pre-step", ({ agent, messages }, next) => {
      try {
        if (!messages || messages.some((message) => message?.source?.kind === "user")) counts.delete(agent);
      } catch {
        /* 计数清理失败不影响主流程 */
      }
      return next();
    });
  } catch (error) {
    log(`工具调用预算提醒未注册（减少思考档不会减少工具调用）：${String(error)}`);
  }

  // ── 通道 3：没有思考档只留下「写文本文件 / 搜索资料 / 抓网页」────────────
  try {
    installToolRestriction(ctx, log, readTier);
  } catch (error) {
    log(`没有思考档的工具裁剪未注册（不会限制工具）：${String(error)}`);
  }

  // ── 通道 4：小组讨论（侧边栏「更多」→ 小组讨论面板）─────────────────────
  try {
    installDiscussion(ctx, log, () => config);
  } catch (error) {
    log(`小组讨论未注册（面板仍可打开，但不会参与回答）：${String(error)}`);
  }

  // ── 通道 5：Ultra 交给「智能体团队」（装了该插件就接管，没装就用通道 4）──
  try {
    installTeamSection(ctx, log, () => config);
  } catch (error) {
    log(`智能体团队协作指令未注册（Ultra 仍用内置讨论）：${String(error)}`);
  }
}

/**
 * loader 的 `unwrapExports()` 是「有 default 就只认 default」：
 * `exports = exports.default ?? exports`（`cordis-plugin-loader` `unwrapExports`）。
 * 所以这里必须把 `Config` 一起挂到 default 上 —— 只写 `export const Config` 的话，
 * 运行时拿到的运行时对象是 `{ apply }`，宿主会认为本插件没有 Config：
 * `listConfigs` 里状态变成 `absent`、`dsh-settings` 也就不可能投影出 `effort-slider-pro`
 * 命名空间，客户端写档位会一直失败（标签显示「· 未同步」）。
 * 官方同类包（如 `dsh-tool-web`、`dsh-repeat-tool-reminder`）的做法是**不导出 default**；
 * 这里保留 default（兼容旧用法）并把 Config 挂上，两条路都能走通。
 */
export default { apply, Config };

/**
 * 只给离线测试用的内部视图：成员健康台账是**模块级**状态（生产里正是靠它跨轮记忆），
 * 测试之间必须能清零，否则前一个用例制造的失败会污染后面所有用例。
 */
export const __internals = {
  installToolRestriction,
  MEMBER_COOLDOWN_MS,
  memberHealth,
  memberKeyOf,
  isMemberCooling,
  markMemberFailed,
  markMemberHealthy,
  coolingReasonOf,
  resetMemberHealth() {
    memberHealth.clear();
  },
};
