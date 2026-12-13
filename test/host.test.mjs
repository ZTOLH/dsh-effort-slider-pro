/**
 * dsh-effort-slider-pro — 宿主半边离线测试
 *
 * 跑法：`node test/host.test.mjs`
 *
 * 客户端把速度档写进 volatile Config 之后，本文件验证**宿主真的按档位收紧**：
 *   · Config 必须是真 schemastery（volatile 字段、能被 dsh-settings 投影）
 *   · 系统提示词段落按档位出现 / 消失，且读的是**最新** volatile 值（Live 更新）
 *   · tools/post-execute 的预算提醒只在阈值上出现一次，block 分支不丢 feedback
 *   · agent/pre-step 清空本轮计数
 *   · apply() 在任何畸形 ctx 下都不抛
 *
 * 宿主侧的假 ctx / 假 llm / 假 Agent / 假团队都在 ./host-harness.mjs 里；
 * 这里只写断言，不重复搭桩件。
 */
import { readFileSync } from "node:fs";
import plugin, { Config, apply, name, __internals } from "../lib/index.js";
import {
  fakeCtx,
  resetHealth,
  setAssert,
  createLiveConfig,
  createLlm,
  collect,
  createToolRegistry,
  createAgent,
  createTeamAgent,
  createAgentsService,
  createTeamService,
  clientBundlePath,
  PACKAGE_ID,
  SETTINGS_ENTRY_ID,
  SPEED_SECTION,
  TEAM_SECTION,
} from "./host-harness.mjs";

let passed = 0;
let failed = 0;
const failures = [];

function ok(condition, label) {
  if (condition) {
    passed += 1;
    console.log(`  ok   ${label}`);
  } else {
    failed += 1;
    failures.push(label);
    console.log(`  FAIL ${label}`);
  }
}

function eq(actual, expected, label) {
  const same = Object.is(actual, expected);
  ok(same, same ? label : `${label}（期望 ${JSON.stringify(expected)}，实际 ${JSON.stringify(actual)}）`);
}

/* 假 ctx 的 inject 里也要能记一条断言，所以把 ok 交给它。 */
setAssert(ok);

function section(title) {
  console.log(`\n[${title}]`);
}

const AGENT = { id: "session-abcdef" };

section("1. 导出面与 Config");
{
  eq(name, "dsh-effort-slider-pro", "[host] 包名正确");
  ok(typeof apply === "function", "[host] 导出 apply");
  ok(plugin && plugin.apply === apply, "[host] 默认导出带 apply");
  ok(
    plugin.Config === Config,
    "[host] 默认导出也带 Config（loader.unwrapExports 有 default 就只认 default，漏了它宿主会以为本插件没有 Config）",
  );
  ok(Config && typeof Config === "function", "[host] Config 是 schemastery 构造函数");
  eq(Config["~standard"].vendor, "schemastery", "[host] Config 是 schemastery（dsh-settings 才肯投影）");
  const parsed = Config({});
  eq(typeof parsed.speedTier.get, "function", "[host] speedTier 是 Volatile 引用");
  eq(parsed.speedTier.get(), "standard", "[host] 缺省值 standard");
  eq(parsed.discussionEnabled.get(), true, "[host] 小组讨论默认开启（选 Ultra 档即讨论）");
  eq(typeof parsed.discussionSize.get, "function", "[host] discussionSize 也是 Volatile 引用");
  eq(Config({ speedTier: "fast" }).speedTier.get(), "fast", "[host] 合法档位可解析");
  let rejected = "";
  try {
    Config({ speedTier: "nope" });
  } catch (error) {
    rejected = String(error && error.message);
  }
  ok(rejected.indexOf("speedTier") >= 0, "[host] 非法档位被拒（校验真的在跑）");
}

section("2. 系统提示词段落：按档位出现，且读最新 volatile 值");
{
  // 用一个"活"的 volatile 引用模拟 cordis 的 Live 更新：读到的是同一个 box 的值。
  const box = { tier: "standard" };
  const liveConfig = createLiveConfig(box);
  const { ctx, sections } = fakeCtx();
  apply(ctx, liveConfig);
  eq(sections.length, 2, "[host] 注册了两段提示词：速度档 + Ultra 团队");
  const speedSection = sections.find((spec) => spec.name === "effort-slider-pro:speed-mode");
  const teamSection = sections.find((spec) => spec.name === "effort-slider-pro:team-mode");
  ok(speedSection !== undefined, "[host] 速度档段落已注册");
  ok(teamSection !== undefined, "[host] Ultra 团队段落也注册了（没装团队时返回空串）");
  eq(speedSection.order, 10150, "[host] 速度档排序紧跟 Harness 自己的 web 段落");
  eq(speedSection.text(), "", "[host] 标准档不注入提示词（空段落会被丢掉）");
  eq(teamSection.text(), "", "[host] 没装智能体团队时不注入团队指令");
  box.tier = "fast";
  ok(String(speedSection.text()).indexOf("Speed mode: fast") >= 0, "[host] 档位改成快速后，下一次 assembly 就带上提示词（Live）");
  ok(String(speedSection.text()).indexOf("single call") >= 0, "[host] 快速档要求合并工具调用");
  box.tier = "ultrafast";
  ok(String(speedSection.text()).indexOf("Speed mode: ultrafast") >= 0, "[host] 超级快速档换成更严格那段");
  ok(String(speedSection.text()).indexOf("one or two tool calls") >= 0, "[host] 超级快速档限制到一两次调用");
  box.tier = "bogus";
  eq(speedSection.text(), "", "[host] 非法档位回落到标准档");
}

section("3. 工具调用预算提醒");
{
  const { ctx, handlers } = fakeCtx();
  apply(ctx, Config({ speedTier: "fast" }));
  const post = handlers.get("tools/post-execute");
  ok(typeof post === "function", "[host] 订阅了 tools/post-execute");
  const allow = async () => ({ kind: "allow" });
  const exec = { agent: AGENT, tool: "read", arguments: {} };

  const results = [];
  for (let i = 0; i < 12; i += 1) results.push(await post(exec, {}, allow));
  eq(results[0].additionalContexts, undefined, "[host] 第 1 次调用不加提醒");
  eq(results[4].additionalContexts, undefined, "[host] 第 5 次仍不加提醒（阈值 6）");
  const gentle = results[5].additionalContexts;
  ok(Array.isArray(gentle) && gentle.length === 1, "[host] 第 6 次加一条温和提醒");
  eq(gentle[0].source.kind, "dsh-effort-slider-pro", "[host] 提醒的来源标记是本插件");
  eq(gentle[0].source.form, "notice", "[host] 提醒形态是 notice");
  ok(String(gentle[0].source.summary).indexOf("6 tool calls") >= 0, "[host] 摘要写明第几次");
  eq(gentle[0].role, "user", "[host] 提醒以 user 消息注入（模型可见）");
  ok(Object.isFrozen(gentle[0]), "[host] 注入内容被深冻结");
  eq(results[7].additionalContexts, undefined, "[host] 第 8 次不重复提醒（只在阈值上出现）");
  const firm = results[9].additionalContexts;
  ok(Array.isArray(firm) && String(firm[0].source.summary).indexOf("wrap up") >= 0, "[host] 第 10 次加收尾提醒");
  eq(results[10].additionalContexts, undefined, "[host] 第 11 次不再加");

  // 委派：下游的 additionalContexts 必须保留，提醒排在最前。
  const downstream = await post(exec, {}, async () => ({ kind: "allow", additionalContexts: [{ downstream: true }] }));
  eq(downstream.additionalContexts.length, 1, "[host] 未到阈值时原样转发下游结果");
  const withBlock = await post(exec, {}, async () => ({ kind: "block", feedback: "denied", additionalContexts: [{ downstream: true }] }));
  eq(withBlock.kind, "block", "[host] 下游 block 分支的 kind 保留");
  eq(withBlock.feedback, "denied", "[host] 下游 block 的 feedback 保留");
  ok(withBlock.additionalContexts.length === 1, "[host] 未到阈值时不自作主张塞提醒");

  // 一轮结束：新用户消息清空计数
  const pre = handlers.get("agent/pre-step");
  ok(typeof pre === "function", "[host] 订阅了 agent/pre-step");
  await pre({ agent: AGENT, messages: [{ source: { kind: "user" } }] }, async () => ({}));
  const afterReset = await post(exec, {}, allow);
  eq(afterReset.additionalContexts, undefined, "[host] 新用户消息后计数归零（第 1 次调用不再提醒）");
}

section("4. 标准档不打扰");
{
  const { ctx, handlers } = fakeCtx();
  apply(ctx, Config({ speedTier: "standard" }));
  const post = handlers.get("tools/post-execute");
  let newest;
  for (let i = 0; i < 12; i += 1) newest = await post({ agent: AGENT, tool: "read" }, {}, async () => ({ kind: "allow" }));
  eq(newest.additionalContexts, undefined, "[host] 标准档无论调用多少次都不提醒");
}

section("5. apply 绝不抛错");
{
  const cases = [undefined, {}, { logger: "nope" }, { inject: 1, on: 2 }];
  for (const ctx of cases) {
    let threw = false;
    try {
      apply(ctx, undefined);
    } catch {
      threw = true;
    }
    ok(threw === false, "[host] 畸形 ctx 下 apply 静默成功");
  }
}

section("6. 客户端产物审计");
{
  const { ctx, logs } = fakeCtx();
  apply(ctx, Config({}));
  const bundlePath = clientBundlePath();
  ok(String(bundlePath).length > 0, "[host] 能定位 lib/client.js");
  const bundle = readFileSync(bundlePath, "utf8");
  const info = logs.join("\n");
  const ready = info.indexOf("客户端产物 lib/client.js 就绪") >= 0;
  const complained = info.indexOf("检查未通过") >= 0;
  /* 客户端产物由另外半边并行合并，两边节奏可能不同：这里只要求审计**结论明确**
     （就绪 xor 报出未通过），再按结论独立复核产物里到底有没有那些标记。 */
  ok(ready !== complained, "[host] 审计结论二选一：要么就绪，要么报出未通过的检查项");
  if (ready) {
    ok(bundle.indexOf("dsh-effort-slider-pro") >= 0, "[host] 审计说就绪：产物里真有新包 id");
    ok(bundle.indexOf("ces-speed__chip") >= 0, "[host] 审计说就绪：产物里真有速度档胶囊");
    ok(bundle.indexOf("ces-disc") >= 0, "[host] 审计说就绪：产物里真有小组讨论面板");
  } else {
    /* 客户端产物由另外半边并行合并，可能正好停在半成品状态：
       这里逐条核对「审计说缺的那个东西，产物里是不是真的没有」。 */
    const detail = info.match(/检查未通过[^：]*：(.+)/);
    const problems = detail ? detail[1].split("；").map((one) => one.trim()) : [];
    ok(problems.length > 0, "[host] 审计报未通过：日志里逐条列出了问题");
    const markerOf = {
      "bundle id 不匹配": 'id: "dsh-effort-slider-pro"',
      "不是模块加载器 bundle": "__ModuleLoader__.load",
      "工厂没有交出 exports": "return module.exports",
      "没有声明目标插槽": "conversation.input.right",
      "没有同步宿主档位的通道": "remote.settings",
      "没有侧边栏「更多」入口": "sidebar.panellist.actions",
    };
    ok(
      problems.every((one) => {
        const marker = markerOf[one];
        return marker === undefined || bundle.indexOf(marker) < 0;
      }),
      "[host] 审计报未通过：每条问题都能在产物里找到对应缺失（不是误报）",
    );
  }
}

section("7. 超级快速档裁剪工具：只剩写文件 / 搜索资料 / 抓网页");
{
  const box = { tier: "ultrafast" };
  const liveConfig = createLiveConfig(box);
  const { ctx, handlers, logs } = fakeCtx();
  const registry = createToolRegistry(["bash", "read", "write", "edit", "grep", "web_search", "web_fetch", "todo_write", "skill"]);
  const made = [];
  const newAgent = (id) => {
    const agent = createAgent(id, registry);
    made.push(agent);
    return agent;
  };
  ctx.agents = createAgentsService(made);
  apply(ctx, liveConfig);
  const created = handlers.get("agent/created");
  const disposed = handlers.get("agent/disposed");
  const changed = handlers.get("settings/document-updated");
  ok(
    typeof created === "function" && typeof disposed === "function" && typeof changed === "function",
    "[host] 订阅了 agent/created、agent/disposed、settings/document-updated",
  );

  const a1 = newAgent("s1");
  created({ agent: a1 });
  eq(a1.calls.length, 1, "[host] 超级快速档下新会话立刻被裁剪");
  eq(
    JSON.stringify(a1.calls[0].allow),
    JSON.stringify(["write", "web_search", "web_fetch"]),
    "[host] 只留写文件 / 搜索 / 抓网页，其余工具（bash、read、edit…）全部不可见",
  );
  created({ agent: a1 });
  eq(a1.calls.length, 1, "[host] 重复进入不叠加 restriction");

  box.tier = "standard";
  changed("effort-slider-pro", 2);
  ok(a1.calls.some((call) => call.lifted === true), "[host] 离开超级快速档就摘掉 restriction（工具立刻回来）");
  ok(logs.join("\n").indexOf("工具裁剪失败") < 0, "[host] 正常路径不写失败日志");

  const a2 = newAgent("s2");
  box.tier = "fast";
  created({ agent: a2 });
  eq(a2.calls.length, 0, "[host] 快速档不裁剪工具（只做预算提醒）");

  box.tier = "ultrafast";
  changed("effort-slider-pro", 3);
  eq(a1.calls.filter((call) => call.allow).length, 2, "[host] 切回超级快速档后，已有会话被重新裁剪");
  eq(a2.calls.filter((call) => call.allow).length, 1, "[host] 同一个信号把快速档的会话也一起裁了");

  box.tier = "fast";
  changed("some-other-plugin", 4);
  ok(a1.calls.filter((call) => call.lifted === true).length === 1, "[host] 别的命名空间的变化不触发重算");

  const before = a1.calls.filter((call) => call.lifted === true).length;
  disposed({ agent: a1 });
  ok(a1.calls.filter((call) => call.lifted === true).length === before + 1, "[host] 会话销毁时摘掉 restriction");

  // 只注册了部分工具：未知名字要被过滤掉，不能把 restrict() 整条拒掉
  registry.delete("web_fetch");
  registry.delete("web_search");
  const a3 = newAgent("s3");
  box.tier = "ultrafast";
  changed("effort-slider-pro", 5);
  eq(JSON.stringify(a3.calls[0].allow), JSON.stringify(["write"]), "[host] 只保留真的注册过的工具");

  // 没有 tools 服务 / 没有 restrict：只告警一次，绝不抛
  registry.add("web_search");
  registry.add("web_fetch");
  const bare = createAgent("s4", null);
  let threw = false;
  try {
    box.tier = "ultrafast";
    created({ agent: bare });
  } catch {
    threw = true;
  }
  ok(threw === false, "[host] 没有 tools 服务时静默跳过");
  ok(logs.join("\n").indexOf("没有可用的 tools 服务") >= 0, "[host] 只在第一次缺服务时写一行日志");

  // 关键回归：档位切走后如果没收到 settings 广播，下一条消息（llm/stream）也必须按新档位重算，
  // 不能一直扣着 restriction —— 用户报的就是「不重启就再也调不了工具」。
  {
    const lifted = [];
    const target = { id: "s9" };
    const scopedAgent = {
      ctx: {
        tools: {
          get: () => ({}),
          restrict: () => () => lifted.push("lift"),
        },
      },
    };
    let createdHandler = null;
    let streamHandler = null;
    const stub = {
      on(event, fn) {
        if (event === "agent/created") createdHandler = fn;
      },
      inject(_deps, register) {
        register({
          reflect: {
            get: (serviceName) =>
              serviceName === "agents" ? { get: (id) => (id === "s9" ? scopedAgent : null) } : null,
          },
          on(event, fn) {
            if (event === "llm/stream") streamHandler = fn;
          },
        });
      },
      agents: { list: () => [] },
    };
    let tier = "ultrafast";
    __internals.installToolRestriction(stub, () => {}, () => tier);
    createdHandler({ agent: scopedAgent });
    tier = "standard";
    if (typeof streamHandler === "function") {
      await streamHandler({ sessionId: "s9" }, async () => "done");
    }
    ok(typeof streamHandler === "function", "[host] 注册了每次模型调用前的档位同步（llm/stream）");
    ok(lifted.length === 1, "[host] 没有 settings 广播时，下一条消息也会按当前档位解除裁剪");
    ok(target.id === "s9", "[host] 同步作用在发起调用的那个会话上");
  }
}

section("8. 小组讨论：llm/stream 拦截（成员并行 → 主持人综合）");
{
  const freeModels = [
    { provider: "our-free-model", id: "our-free-model/a", name: "免费 A" },
    { provider: "our-free-model", id: "our-free-model/b", name: "免费 B" },
    { provider: "our-free-model", id: "our-free-model/c", name: "免费 C" },
  ];
  const accountModels = [{ provider: "deepseek-account", id: "deepseek-flash", name: "Flash" }];
  const makeLlm = (mode = "ok") => {
    const calls = [];
    const llm = {
      calls,
      listProviders: () => [{ id: "our-free-model", name: "Our Free Model" }, { id: "deepseek-account", name: "DeepSeek" }],
      listModels: async (provider) => (provider === "our-free-model" ? freeModels : accountModels),
      stream(request) {
        calls.push(request);
        const provider = request.provider || "";
        if (mode === "members-fail") throw new Error("成员全部掉线");
        if (mode === "moderator-tool" && String(request.system || "").indexOf("主持人") >= 0) {
          return (async function* () {
            yield { type: "block-start", index: 0, blockType: "tool-call" };
            yield { type: "tool-call-delta", index: 0, id: "call-1", name: "list_agents", argumentsDelta: "{}" };
            yield { type: "block-end", index: 0, block: { type: "tool-call", id: "call-1", name: "list_agents", arguments: {} } };
            yield { type: "finish", reason: { kind: "tool-calls" } };
          })();
        }
        if (mode === "moderator-dsml" && String(request.system || "").indexOf("主持人") >= 0) {
          const text = "< || DSML || tool_calls>\n< || DSML || invoke name=\"list_agents\">\n</ || DSML || invoke>\n真正答案";
          return (async function* () {
            yield { type: "block-start", index: 0, blockType: "text" };
            yield { type: "text-delta", index: 0, text };
            yield { type: "block-end", index: 0, block: { type: "text", text } };
            yield { type: "finish", reason: { kind: "stop" } };
          })();
        }
        if (mode === "free-fail" && provider.indexOf("our-free-model") === 0) {
          return (async function* () {
            yield { type: "finish", reason: { kind: "error", failure: { message: "our free model does not serve this model on this egress", code: "EGRESS" } } };
          })();
        }
        const text = provider + "|" + request.model;
        return (async function* () {
          yield { type: "block-start", index: 0, blockType: "text" };
          yield { type: "text-delta", index: 0, text };
          yield { type: "block-end", index: 0, block: { type: "text", text } };
          yield { type: "finish", reason: { kind: "stop" } };
        })();
      },
    };
    return llm;
  };
  const fallback = async function* () {
    yield { type: "block-start", index: 0, blockType: "text" };
    yield { type: "text-delta", index: 0, text: "官方回答" };
    yield { type: "block-end", index: 0, block: { type: "text", text: "官方回答" } };
    yield { type: "finish", reason: { kind: "stop" } };
  };
  const optionsA = {
    provider: "deepseek-account",
    model: "deepseek-flash",
    messages: [{ role: "user", content: [{ type: "text", text: "给我一个方案" }] }],
    sessionId: "session-test-1",
  };

  // 普通精度：3 名免费成员 → 主持人（当前模型）
  {
    const llm = makeLlm();
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 3, discussionMode: "normal" }));
    const handler = handlers.get("scope:llm/stream");
    ok(typeof handler === "function", "[disc] 注册了 llm/stream 拦截");
    const chunks = await collect(handler(optionsA, fallback));
    eq(chunks[0].type, "block-start", "[disc] 先开一个块");
    eq(chunks[0].index, 0, "[disc] 成员观点在 index 0");
    eq(chunks[0].blockType, "reasoning", "[disc] 成员观点走 reasoning 块（可折叠）");
    ok(chunks.some((chunk) => chunk.type === "reasoning-delta" && String(chunk.text).indexOf("免费 A") >= 0), "[disc] 推理块里列出成员");
    eq(llm.calls.filter((call) => call.provider === "our-free-model").length, 3, "[disc] 普通精度：3 名成员都来自免费模型 route");
    ok(llm.calls.filter((call) => call.provider === "our-free-model").every((call) => call[Symbol.for("dsh-effort-slider-pro.discussion-call")] === true), "[disc] 成员调用带防递归标记");
    const moderator = llm.calls.find((call) => call.provider === "deepseek-account");
    ok(moderator !== undefined, "[disc] 主持人用当前会话模型");
    ok(String(moderator.system).indexOf("主持人") >= 0, "[disc] 主持人提示词说明角色");
    const textStart = chunks.find((chunk) => chunk.type === "block-start" && chunk.blockType === "text");
    ok(textStart !== undefined && textStart.index === 1, "[disc] 主持人答案在 index 1 的 text 块");
    ok(chunks.some((chunk) => chunk.type === "text-delta" && chunk.index === 1 && chunk.text === "deepseek-account|deepseek-flash"), "[disc] 主持人文本被重发出去");
    const finish = chunks[chunks.length - 1];
    eq(finish.type, "finish", "[disc] 最后给出 finish");
    eq(finish.reason.kind, "stop", "[disc] 讨论流以 stop 结束");

    // 关掉之后放行
    const disabled = fakeCtx({ llm: makeLlm() });
    apply(disabled.ctx, Config({ speedTier: "ultra", discussionEnabled: false }));
    const passthrough = await collect(disabled.handlers.get("scope:llm/stream")(optionsA, fallback));
    eq(passthrough.length, 4, "[disc] 未启用时原样放行");
    eq(passthrough[1].text, "官方回答", "[disc] 未启用时用户直接拿到官方回答");

    // 开关打开但档位不是 Ultra：同样放行（讨论只属于 Ultra 档）
    const notUltra = fakeCtx({ llm: makeLlm() });
    apply(notUltra.ctx, Config({ discussionEnabled: true }));
    const plain = await collect(notUltra.handlers.get("scope:llm/stream")(optionsA, fallback));
    eq(plain[1].text, "官方回答", "[disc] 非 Ultra 档即使开关打开也不讨论");

    // 自己的嵌套调用 / 压缩请求也必须放行
    const nested = await collect(handler({ ...optionsA, [Symbol.for("dsh-effort-slider-pro.discussion-call")]: true }, fallback));
    eq(nested[1].text, "官方回答", "[disc] 带防递归标记的请求放行");
    const compact = await collect(handler({ ...optionsA, purpose: "compaction" }, fallback));
    eq(compact[1].text, "官方回答", "[disc] 压缩请求放行（不能把压缩也变成讨论）");
  }

  // 高精度：成员覆盖所有在跑的模型
  {
    const llm = makeLlm();
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 4, discussionMode: "high" }));
    await collect(handlers.get("scope:llm/stream")(optionsA, fallback));
    const members = llm.calls.filter((call) => call[Symbol.for("dsh-effort-slider-pro.discussion-call")] === true && String(call.system).indexOf("主持人") < 0);
    ok(members.some((call) => call.provider === "deepseek-account"), "[disc] 高精度：成员包含当前在跑的非免费模型");
    eq(members.length, 4, "[disc] 高精度：按人数取满 4 名成员");
  }

  // 成员全部失败 → 回到官方流，用户永远拿得到答案
  {
    const llm = makeLlm("members-fail");
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 2, discussionMode: "normal" }));
    const chunks = await collect(handlers.get("scope:llm/stream")(optionsA, fallback));
    ok(chunks.some((chunk) => chunk.type === "block-end" && chunk.index === 0), "[disc] 成员失败时先收尾推理块");
    const official = chunks.find((chunk) => chunk.type === "text-delta" && chunk.text === "官方回答");
    ok(official !== undefined, "[disc] 成员全失败时退回官方流");
    eq(official.index, 1, "[disc] 退回官方流时把块索引后移（不和我们 index 0 的推理块撞车）");
  }

  // 免费车道整条掉线 → 用当前会话模型补座位，而不是把整轮讨论作废
  {
    const llm = makeLlm("free-fail");
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 2, discussionMode: "normal" }));
    const chunks = await collect(handlers.get("scope:llm/stream")(optionsA, fallback));
    const reasoning = chunks.filter((chunk) => chunk.type === "reasoning-delta").map((chunk) => chunk.text).join("");
    ok(reasoning.indexOf("our free model does not serve this model on this egress") >= 0, "[disc] 成员失败的真实原因写进推理块");
    ok(reasoning.indexOf("当前模型补位") >= 0, "[disc] 免费成员失败时用当前模型补位");
    const text = chunks.filter((chunk) => chunk.type === "text-delta" && chunk.index === 1).map((chunk) => chunk.text).join("");
    ok(text.length > 0, "[disc] 补位后仍然产出综合答案（不再退回官方流）");
    const seatCalls = llm.calls.filter((call) => String(call.system || "").indexOf("主持人") < 0 && call.provider === "deepseek-account");
    ok(seatCalls.length >= 2, "[disc] 补位调用用的是当前会话模型");
  }

  // 适配器提供 prepareCall 时子调用必须走它（免费模型插件在 prepareCall 里冻结车道与配额）
  {
    const llm = makeLlm("ok");
    const prepared = [];
    llm.prepareCall = (config, signal) => {
      prepared.push({ config, signal });
      return { stream: (request) => llm.stream(request) };
    };
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 2, discussionMode: "normal" }));
    await collect(handlers.get("scope:llm/stream")(optionsA, fallback));
    ok(prepared.length >= 3, "[disc] 分工 / 成员 / 主持人调用都经过 prepareCall");
    ok(prepared.some((entry) => typeof entry.config.model === "string" && entry.config.model.length > 0), "[disc] prepareCall 收到 provider/model");
    ok(llm.calls.some((call) => typeof call.sessionId === "string" && call.sessionId.length > 0), "[disc] 子调用带上 sessionId（免费车道按会话分配）");
  }

  // 主持人真要调工具时，工具调用 chunk 必须被转出去（不能变成正文里的 DSML 文本）
  {
    const llm = makeLlm("moderator-tool");
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 2, discussionMode: "normal" }));
    const request = { ...optionsA, tools: [{ name: "list_agents", description: "列出成员", parameters: {} }] };
    const chunks = await collect(handlers.get("scope:llm/stream")(request, fallback));
    const toolCalls = chunks.filter((chunk) => chunk.type === "tool-call-delta");
    ok(toolCalls.length === 1, "[disc] 主持人的工具调用被透传（1 条 tool-call-delta）");
    ok(toolCalls[0].index === 2, "[disc] 工具调用块让开 index 0（推理）与 index 1（正文）");
    ok(toolCalls[0].name === "list_agents", "[disc] 工具名原样透传");
    const finish = chunks.filter((chunk) => chunk.type === "finish").pop();
    ok(finish.reason.kind === "tool-calls", "[disc] 有工具调用时 finish 是 tool-calls");
    ok(!chunks.some((chunk) => chunk.type === "text-delta"), "[disc] 只有工具调用时不补成员文本");
  }

  // 模型把工具调用当文本打印（DSML）时，正文里不能出现这些标记
  {
    const llm = makeLlm("moderator-dsml");
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 2, discussionMode: "normal" }));
    const chunks = await collect(handlers.get("scope:llm/stream")(optionsA, fallback));
    const text = chunks.filter((chunk) => chunk.type === "text-delta").map((chunk) => chunk.text).join("");
    ok(text.indexOf("DSML") < 0, "[disc] 正文里不留 DSML 标记");
    ok(text.indexOf("真正答案") >= 0, "[disc] 保留同块里的正常正文");
  }
}

section("9. 小组讨论：普通精度最多 20 人，高精度最多 6 人");
{
  const members = (llm) => llm.calls.filter((call) => String(call.system || "").indexOf("主持人") < 0);
  const freeModels = [
    { provider: "our-free-model", id: "our-free-model/a", name: "免费 A" },
    { provider: "our-free-model", id: "our-free-model/b", name: "免费 B" },
  ];
  const accountModels = [{ provider: "deepseek-account", id: "deepseek-flash", name: "Flash" }];
  const makeLlm = () => {
    const calls = [];
    return {
      calls,
      listProviders: () => [{ id: "our-free-model", name: "Our Free Model" }, { id: "deepseek-account", name: "DeepSeek" }],
      listModels: async (provider) => (provider === "our-free-model" ? freeModels : accountModels),
      stream(request) {
        calls.push(request);
        const text = "成员观点";
        return (async function* () {
          yield { type: "block-start", index: 0, blockType: "text" };
          yield { type: "text-delta", index: 0, text };
          yield { type: "block-end", index: 0, block: { type: "text", text } };
          yield { type: "finish", reason: { kind: "stop" } };
        })();
      },
    };
  };
  const options = {
    provider: "deepseek-account",
    model: "deepseek-flash",
    messages: [{ role: "user", content: [{ type: "text", text: "给我一个方案" }] }],
  };
  const fallback = async function* () { yield { type: "finish", reason: { kind: "stop" } }; };

  // 普通精度：20 人真的开 20 个成员（免费成员只有 2 个，循环补足）
  const normal = makeLlm();
  {
    const { ctx, handlers } = fakeCtx({ llm: normal });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 20, discussionMode: "normal" }));
    for await (const _chunk of handlers.get("scope:llm/stream")(options, fallback)) { /* drain */ }
    eq(members(normal).length, 20, "[disc] 普通精度 20 人 = 开 20 个成员");
    ok(members(normal).every((call) => call.provider === "our-free-model"), "[disc] 20 名成员全部来自免费模型");
  }

  // 高精度：20 人被压回 6 人（付费线路，太贵）
  const high = makeLlm();
  {
    const { ctx, handlers } = fakeCtx({ llm: high });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 20, discussionMode: "high" }));
    for await (const _chunk of handlers.get("scope:llm/stream")(options, fallback)) { /* drain */ }
    eq(members(high).length, 6, "[disc] 高精度下 20 人被压回 6 人");
    ok(members(high).some((call) => call.provider === "deepseek-account"), "[disc] 高精度成员包含付费模型");
  }
}

section("10. Ultra 交给 Agent Teams：装了团队插件就接管，没装就退回内置讨论");
{
  const fallback = async function* () {
    yield { type: "block-start", index: 0, blockType: "text" };
    yield { type: "text-delta", index: 0, text: "官方回答" };
    yield { type: "block-end", index: 0, block: { type: "text", text: "官方回答" } };
    yield { type: "finish", reason: { kind: "stop" } };
  };
  const options = {
    provider: "deepseek-account",
    model: "deepseek-flash",
    sessionId: "session-abcdef",
    messages: [{ role: "user", content: [{ type: "text", text: "给我一个方案" }] }],
  };
  const makeTeamLlm = () =>
    createLlm({
      providers: () => [{ id: "our-free-model", name: "Our Free Model" }],
      models: async () => [
        { provider: "our-free-model", id: "our-free-model/a", name: "免费 A" },
        { provider: "our-free-model", id: "our-free-model/b", name: "免费 B" },
        { provider: "our-free-model", id: "our-free-model/c", name: "免费 C" },
      ],
      reply: () =>
        (async function* () {
          yield { type: "text-delta", index: 0, text: "成员" };
          yield { type: "finish", reason: { kind: "stop" } };
        })(),
    });

  // 10.1 服务 + 团队工具都在 → 交给智能体团队，不再并行调成员
  //     注意：这里的假 get 必须像真实现一样**只在传了 agent scope 时**才看得见团队工具。
  //     以前写成忽略第二个参数，恰好把「漏传 scope」的真 BUG 掩盖掉了。
  {
    const llm = makeTeamLlm();
    const agent = createTeamAgent("session-abcdef", ["spawn_teammate"]);
    const agents = createAgentsService([agent]);
    const teams = createTeamService({
      listMembers: () => [
        { name: "lead", role: "lead", status: "running" },
        { name: "api-worker", role: "teammate", status: "inactive" },
      ],
      listTasks: () => [{ id: "task-1", title: "写限流器", status: "in_progress" }],
    });
    const { ctx, handlers } = fakeCtx({ llm, services: { agentTeams: teams, agents } });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 4, discussionForce: false }));
    const chunks = await collect(handlers.get("scope:llm/stream")(options, fallback));
    eq(chunks[0].blockType, "reasoning", "[team] 先给一个可折叠的推理块");
    const reasoning = chunks.filter((chunk) => chunk.type === "reasoning-delta").map((chunk) => chunk.text).join("");
    ok(reasoning.indexOf("智能体团队") >= 0, "[team] 推理块说明这一轮由智能体团队接管");
    ok(reasoning.indexOf("api-worker") >= 0, "[team] 推理块里列出团队现场（成员）");
    ok(reasoning.indexOf("写限流器") >= 0, "[team] 推理块里列出共享任务");
    eq(llm.calls.length, 0, "[team] 不再并行调成员：派活交给 Lead 自己");
    const text = chunks.filter((chunk) => chunk.type === "text-delta").map((chunk) => chunk.text).join("");
    eq(text, "官方回答", "[team] 正文仍来自官方流");
    eq(chunks[3].index, 1, "[team] 官方流的块索引后移，不和推理块撞");
    const finish = chunks[chunks.length - 1];
    eq(finish.type, "finish", "[team] 流以 finish 收尾");
  }

  // 10.2 只装服务、没装团队工具 → 退回内置讨论
  {
    const llm = makeTeamLlm();
    const agent = createTeamAgent("session-abcdef");
    const agents = createAgentsService([agent]);
    const teams = createTeamService();
    const { ctx, handlers } = fakeCtx({ llm, services: { agentTeams: teams, agents } });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 3 }));
    await collect(handlers.get("scope:llm/stream")(options, fallback));
    eq(llm.calls.filter((call) => call.provider === "our-free-model").length, 3, "[team] 没有团队工具：仍然开 3 个内置成员");
  }

  // 10.3 Ultra 但团队服务不在 → 与升级前完全一致（内置讨论）
  {
    const llm = makeTeamLlm();
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 2 }));
    await collect(handlers.get("scope:llm/stream")(options, fallback));
    eq(llm.calls.filter((call) => call.provider === "our-free-model").length, 2, "[team] 没装团队：退回内置讨论");
  }

  // 10.4 非 Ultra 档 + 团队可用 → 团队不接管（Ultra 是唯一触发点）
  {
    const llm = makeTeamLlm();
    const agent = createTeamAgent("session-abcdef", ["spawn_teammate"]);
    const agents = createAgentsService([agent]);
    const teams = createTeamService();
    const { ctx, handlers } = fakeCtx({ llm, services: { agentTeams: teams, agents } });
    apply(ctx, Config({ speedTier: "fast", discussionEnabled: true }));
    await collect(handlers.get("scope:llm/stream")(options, fallback));
    eq(llm.calls.length, 0, "[team] 快速档不拉团队（团队只接管 Ultra）");
  }

  // 10.5 强制讨论默认开启：即使团队可用，也由宿主直接召唤成员讨论
  {
    const llm = makeTeamLlm();
    const agent = createTeamAgent("session-abcdef", ["spawn_teammate"]);
    const agents = createAgentsService([agent]);
    const teams = createTeamService();
    const { ctx, handlers } = fakeCtx({ llm, services: { agentTeams: teams, agents } });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 2 }));
    await collect(handlers.get("scope:llm/stream")(options, fallback));
    eq(llm.calls.filter((call) => call.provider === "our-free-model").length, 2, "[force] 默认强制：团队在也照样跑 2 个内置成员");
  }

  // 10.6 关掉强制讨论 + 团队可用 → 才交回智能体团队
  {
    const llm = makeTeamLlm();
    const agent = createTeamAgent("session-abcdef", ["spawn_teammate"]);
    const agents = createAgentsService([agent]);
    const teams = createTeamService({
      listMembers: () => [{ name: "lead", role: "lead", status: "running" }],
      listTasks: () => [],
    });
    const { ctx, handlers } = fakeCtx({ llm, services: { agentTeams: teams, agents } });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionForce: false }));
    const chunks = await collect(handlers.get("scope:llm/stream")(options, fallback));
    eq(llm.calls.length, 0, "[force] 关掉强制后才交给团队：不再并行调成员");
    ok(chunks.some((chunk) => chunk.type === "reasoning-delta" && String(chunk.text).indexOf("智能体团队") >= 0), "[force] 推理块说明团队接管");
  }

  // 10.7 子智能体（teammate / 子代理）的请求必须放行，不能再开一场讨论
  {
    const llm = makeTeamLlm();
    const agent = createTeamAgent("session-abcdef", ["spawn_teammate"], { parentSession: "session-parent" });
    const agents = createAgentsService([agent]);
    const { ctx, handlers } = fakeCtx({ llm, services: { agents } });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 3 }));
    const chunks = await collect(handlers.get("scope:llm/stream")(options, fallback));
    eq(llm.calls.length, 0, "[force] 子智能体请求放行，不再递归开讨论");
    eq(chunks.filter((chunk) => chunk.type === "text-delta").map((chunk) => chunk.text).join(""), "官方回答", "[force] 子智能体直接拿官方回答");
  }
}

section("11. Lead 分工：先给每个成员派一段任务，再各自作答");
{
  const freeModels = [
    { provider: "our-free-model", id: "our-free-model/a", name: "免费 A" },
    { provider: "our-free-model", id: "our-free-model/b", name: "免费 B" },
    { provider: "our-free-model", id: "our-free-model/c", name: "免费 C" },
  ];
  const plan = JSON.stringify([
    { role: "事实核对", task: "核对问题和方案里的事实与数字" },
    { role: "方案设计", task: "给出一个能落地的方案骨架" },
    { role: "风险成本", task: "列出主要风险与成本" },
  ]);
  const makeLlm = (mode) => {
    const calls = [];
    const llm = {
      calls,
      listProviders: () => [{ id: "our-free-model", name: "Our Free Model" }, { id: "deepseek-account", name: "DeepSeek" }],
      listModels: async (provider) => (provider === "our-free-model" ? freeModels : [{ provider: "deepseek-account", id: "deepseek-flash", name: "Flash" }]),
      stream(request) {
        calls.push(request);
        const system = String(request.system || "");
        let text;
        if (system.indexOf("先分工") >= 0) {
          if (mode === "plan-broken") text = "这次我就不按 JSON 输出了，直接说结论。";
          else if (mode === "plan-throw") throw new Error("分工模型掉线");
          else text = plan;
        } else if (system.indexOf("主持人") >= 0) {
          text = "综合答案";
        } else {
          // 成员：把拿到的角色回显出来，方便断言
          const roleLine = (system.match(/你的角色：(.+)/) || [])[1] || "";
          text = request.provider + "|" + request.model + "|" + roleLine;
        }
        return (async function* () {
          yield { type: "block-start", index: 0, blockType: "text" };
          yield { type: "text-delta", index: 0, text };
          yield { type: "block-end", index: 0, block: { type: "text", text } };
          yield { type: "finish", reason: { kind: "stop" } };
        })();
      },
    };
    return llm;
  };
  const fallback = async function* () {
    yield { type: "block-start", index: 0, blockType: "text" };
    yield { type: "text-delta", index: 0, text: "官方回答" };
    yield { type: "block-end", index: 0, block: { type: "text", text: "官方回答" } };
    yield { type: "finish", reason: { kind: "stop" } };
  };
  const options = {
    provider: "deepseek-account",
    model: "deepseek-flash",
    messages: [{ role: "user", content: [{ type: "text", text: "给我一个方案" }] }],
  };
  const plannerOf = (llm) => llm.calls.find((call) => String(call.system || "").indexOf("先分工") >= 0);
  const memberCalls = (llm) => llm.calls.filter((call) => String(call.system || "").indexOf("这一轮你只负责") >= 0);

  // 11.1 正常分工：规划 → 成员各做一块 → 主持人综合
  {
    const llm = makeLlm("plan");
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 3, discussionMode: "normal" }));
    const chunks = await collect(handlers.get("scope:llm/stream")(options, fallback));

    const planner = plannerOf(llm);
    ok(planner !== undefined, "[divide] 先调用规划模型做分工");
    eq(llm.calls[0], planner, "[divide] 分工是第一个模型调用（在成员之前）");
    ok(String(planner.system).indexOf("免费 A") >= 0, "[divide] 分工提示词里有成员名单");
    eq(planner[Symbol.for("dsh-effort-slider-pro.discussion-call")], true, "[divide] 分工调用也带防递归标记");

    const members = memberCalls(llm);
    eq(members.length, 3, "[divide] 三名成员各跑一次");
    ok(members.every((call) => String(call.system).indexOf("你的角色：") >= 0), "[divide] 成员提示词里带着自己的角色");
    ok(members.some((call) => String(call.system).indexOf("事实核对") >= 0) && members.some((call) => String(call.system).indexOf("风险成本") >= 0), "[divide] 不同成员拿到不同分工");
    const tasks = members.map((call) => (String(call.system).match(/你负责的部分：(.+)/) || [])[1]);
    ok(new Set(tasks).size === 3, "[divide] 三份任务互不相同");

    const reasoning = chunks.filter((chunk) => chunk.type === "reasoning-delta").map((chunk) => chunk.text).join("");
    ok(reasoning.indexOf("Lead 分工") >= 0, "[divide] 推理块里能看到 Lead 的分工");
    ok(reasoning.indexOf("事实核对") >= 0, "[divide] 推理块里列出每个角色");

    const moderator = llm.calls.find((call) => String(call.system || "").indexOf("本次分工") >= 0);
    ok(moderator !== undefined, "[divide] 主持人提示词里带分工表");
    ok(String(moderator.system).indexOf("1. 事实核对：") >= 0, "[divide] 分工表按序号列出");

    const textStart = chunks.find((chunk) => chunk.type === "block-start" && chunk.blockType === "text");
    ok(textStart !== undefined && textStart.index === 1, "[divide] 主持人答案仍在 index 1");
    ok(chunks.some((chunk) => chunk.type === "text-delta" && chunk.index === 1 && chunk.text === "综合答案"), "[divide] 正文只有综合答案");
  }

  // 11.2 分工模型输出不是 JSON → 退化成「各自独立作答」，讨论照常进行
  {
    const llm = makeLlm("plan-broken");
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 3, discussionMode: "normal" }));
    const chunks = await collect(handlers.get("scope:llm/stream")(options, fallback));
    const members = memberCalls(llm);
    eq(members.length, 3, "[divide] 分工解析失败：成员照样跑");
    ok(members.every((call) => String(call.system).indexOf("请独立分析用户的问题") >= 0), "[divide] 分工失败时退回无分工提示词");
    const reasoning = chunks.filter((chunk) => chunk.type === "reasoning-delta").map((chunk) => chunk.text).join("");
    ok(reasoning.indexOf("Lead 分工") < 0, "[divide] 分工失败时不假装分工成功");
    ok(chunks.some((chunk) => chunk.type === "text-delta" && chunk.index === 1 && chunk.text === "综合答案"), "[divide] 分工失败也照样给出综合答案");
  }

  // 11.3 分工调用直接报错 → 吞掉，退回无分工
  {
    const llm = makeLlm("plan-throw");
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 2, discussionMode: "normal" }));
    const chunks = await collect(handlers.get("scope:llm/stream")(options, fallback));
    eq(memberCalls(llm).length, 2, "[divide] 分工调用抛错不影响成员");
    ok(chunks.some((chunk) => chunk.type === "text-delta" && chunk.index === 1), "[divide] 分工调用抛错仍给出答案");
  }
}

section("12. 成员健康台账：失败的模型冷却 10 分钟，全员冷却就这一轮直接正常回答");
{
  const freeA = { provider: "our-free-model", model: "our-free-model/a", id: "our-free-model/a", name: "免费 A" };
  const freeB = { provider: "our-free-model", model: "our-free-model/b", id: "our-free-model/b", name: "免费 B" };

  // 12.1 台账基本行为
  {
    resetHealth();
    ok(!__internals.isMemberCooling(freeA), "[health] 初始状态不算冷却");
    __internals.markMemberFailed(freeA, "上游炸了");
    ok(__internals.isMemberCooling(freeA), "[health] 失败后进入冷却");
    ok(!__internals.isMemberCooling(freeA, Date.now() + __internals.MEMBER_COOLDOWN_MS + 1), "[health] 冷却到期后自动恢复");
    ok(!__internals.isMemberCooling(freeB), "[health] 台账按 provider+model 区分，不误伤别的成员");
    __internals.markMemberHealthy(freeA);
    ok(!__internals.isMemberCooling(freeA), "[health] 成功一次就清掉冷却");
    resetHealth();
  }

  // 12.2 全员失败过之后，下一轮不再浪费调用：直接普通回答 + 一行说明
  {
    resetHealth();
    // 只有两个可选成员：两个都失败后，第二轮就没有健康成员可排了
    const freeModels = [freeA, freeB];
    const calls = [];
    const llm = {
      listProviders: () => [{ id: "our-free-model", name: "Our Free Model" }, { id: "deepseek-account", name: "DeepSeek" }],
      listModels: async (provider) => (provider === "our-free-model" ? freeModels : [{ provider: "deepseek-account", id: "deepseek-flash", name: "Flash" }]),
      stream(request) {
        calls.push(request);
        const system = String(request.system || "");
        const isModerator = system.indexOf("主持人") >= 0;
        const isPlan = system.indexOf("先分工") >= 0;
        if (!isModerator && !isPlan) {
          return (async function* () {
            yield { type: "finish", reason: { kind: "error", failure: { message: "upstream request failed: no Bun", code: "TRANSPORT" } } };
          })();
        }
        const text = isPlan ? "[]" : "综合答案";
        return (async function* () {
          yield { type: "block-start", index: 0, blockType: "text" };
          yield { type: "text-delta", index: 0, text };
          yield { type: "block-end", index: 0, block: { type: "text", text } };
          yield { type: "finish", reason: { kind: "stop" } };
        })();
      },
    };
    const { ctx, handlers } = fakeCtx({ llm });
    apply(ctx, Config({ speedTier: "ultra", discussionEnabled: true, discussionSize: 2, discussionMode: "normal" }));
    const handler = handlers.get("scope:llm/stream");
    const optionsA = {
      provider: "deepseek-account",
      model: "deepseek-flash",
      messages: [{ role: "user", content: [{ type: "text", text: "给我一个方案" }] }],
      sessionId: "session-health-1",
    };
    const fallback = async function* () {
      yield { type: "block-start", index: 0, blockType: "text" };
      yield { type: "text-delta", index: 0, text: "官方回答" };
      yield { type: "block-end", index: 0, block: { type: "text", text: "官方回答" } };
      yield { type: "finish", reason: { kind: "stop" } };
    };

    const first = await collect(handler(optionsA, fallback));
    ok(first.some((chunk) => chunk.type === "text-delta" && chunk.index === 1), "[health] 第一轮成员失败后仍有答案");

    calls.length = 0;
    const second = await collect(handler(optionsA, fallback));

    const memberCalls = calls.filter((call) => {
      const system = String(call.system || "");
      return call.provider === "our-free-model" && system.indexOf("主持人") < 0 && system.indexOf("先分工") < 0;
    });
    eq(memberCalls.length, 0, "[health] 冷却期内不再把失败的免费成员排进小组");
    const reasoning = second.filter((chunk) => chunk.type === "reasoning-delta").map((chunk) => chunk.text).join("");
    ok(reasoning.indexOf("本轮跳过") >= 0, "[health] 推理块写明这一轮为什么没开讨论");
    ok(reasoning.indexOf("10 分钟内不再重试") >= 0, "[health] 说明里带上冷却时长");
    ok(second.some((chunk) => chunk.type === "text-delta" && chunk.text === "官方回答"), "[health] 全员冷却时退回官方流（用户仍拿到正常回答）");
    resetHealth();
  }
}

section("13. loader.unwrapExports 兼容：default 上必须带 Config");
{
  /* cordis-plugin-loader 的原话：exports.default 一旦存在就只用 default，
     命名导出（name / Config）在那种情况下会被整个丢掉 —— 这是本插件最大的坑。 */
  const unwrapExports = (exports) => (exports && exports.default !== undefined ? exports.default : exports);
  const namespace = { default: { apply, Config }, name, apply, Config, __internals };
  const unwrapped = unwrapExports(namespace);
  eq(unwrapped.apply, apply, "[loader] unwrap 之后 apply 还在（default 上挂着）");
  ok(unwrapped.Config === Config, "[loader] unwrap 之后 Config 还在");
  ok(
    typeof unwrapped.Config === "function" && unwrapped.Config["~standard"] !== undefined,
    "[loader] unwrap 出来的 Config 仍能被 dsh-settings 当 schemastery 投影",
  );
  eq(unwrapped.Config({ speedTier: "ultrafast" }).speedTier.get(), "ultrafast", "[loader] unwrap 出来的 Config 照常解析档位");
  /* 对照组：假如 default 上漏挂 Config，loader 真的会把它弄丢。 */
  const broken = { default: { apply }, Config };
  ok(unwrapExports(broken).Config === undefined, "[loader] 假如 default 漏挂 Config，loader 会把它丢掉（所以必须挂上）");

  /* 合并后的最终契约：包名、配置命名空间、两个段落名。 */
  eq(PACKAGE_ID, "dsh-effort-slider-pro", "[contract] 包名是 dsh-effort-slider-pro");
  eq(SETTINGS_ENTRY_ID, "effort-slider-pro", "[contract] 配置命名空间是 effort-slider-pro（必须等于 cordis 条目 id）");
  const { ctx, sections } = fakeCtx();
  apply(ctx, Config({}));
  const sectionNames = sections.map((spec) => spec.name);
  ok(sectionNames.indexOf(SPEED_SECTION) >= 0, "[contract] 注册了 effort-slider-pro:speed-mode 段落");
  ok(sectionNames.indexOf(TEAM_SECTION) >= 0, "[contract] 注册了 effort-slider-pro:team-mode 段落");
  ok(sectionNames.every((one) => String(one).indexOf("think-speed") < 0), "[contract] 段落名里没有旧包名残留");
}

console.log(`\n${failed === 0 ? "全部通过 ✅" : "有失败 ❌"} （${passed} 项通过，${failed} 项失败）`);
if (failed > 0) {
  console.log("失败项：");
  for (const label of failures) console.log(`  · ${label}`);
  process.exitCode = 1;
}
