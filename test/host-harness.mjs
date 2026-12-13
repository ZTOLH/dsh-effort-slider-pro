/**
 * dsh-effort-slider-pro — 宿主半边离线测试台
 *
 * 只放**宿主侧**的桩件（沿用上游测试里那套假 ctx / 假服务形状）：
 *   · `fakeCtx()`      —— 假 cordis 上下文：logger / inject / on / reflect / agents
 *   · `createLlm()`     —— 假 llm 服务：listProviders / listModels / stream / prepareCall
 *   · `createAgent()`   —— 假 Agent：带 tools.get / tools.restrict 的 per-agent 作用域
 *   · `createTeamAgent()` / `createAgentsService()` / `createTeamService()`
 *                        —— 假「智能体团队」现场（成员 / 任务板 / 团队工具）
 *
 * 这里**不碰 DOM、不碰 React**：宿主半边与界面无关，客户端那套假 DOM/假 React 在
 * ./harness.mjs 里，两边互不依赖 —— 宿主测试因此在任何机器上都能直接跑。
 */
import { fileURLToPath } from "node:url";
import { __internals } from "../lib/index.js";

/** 清空成员健康台账：它是模块级状态，跨用例会互相污染。 */
export function resetHealth() {
  __internals.resetMemberHealth();
}

/** 本轮宿主测试跑在哪个包上（断言里用得到）。 */
export const PACKAGE_ID = "dsh-effort-slider-pro";
/** 配置命名空间（= cordis 条目 id）。 */
export const SETTINGS_ENTRY_ID = "effort-slider-pro";
/** 本插件注册的两段系统提示词。 */
export const SPEED_SECTION = "effort-slider-pro:speed-mode";
export const TEAM_SECTION = "effort-slider-pro:team-mode";

/* ───────────────────────────── 假 cordis 上下文 ───────────────────────────── */

/* 断言钩子：测试把它的 ok() 交进来，桩件里的软断言就能记账（默认什么都不做）。 */
let assertHook = null;

/** 让桩件里的断言写进测试的通过/失败计数。 */
export function setAssert(fn) {
  assertHook = typeof fn === "function" ? fn : null;
}

/**
 * 假宿主 ctx：只实现本插件用到的那几个面。
 *
 * `options.services` 预置 reflect.get 能取到的服务（agentTeams / agents …）；
 * `options.llm` 替换注入作用域里的 llm 服务；`options.agents` 预置 ctx.agents。
 */
export function fakeCtx(options = {}) {
  resetHealth();
  const sections = [];
  const handlers = new Map();
  const logs = [];
  const services = options.services || {};
  const reflect = { get: (name) => (services[name] === undefined ? null : services[name]) };
  const defaultLlm = {
    listProviders: () => [],
    listModels: async () => [],
    stream: () => {
      throw new Error("fake scope 没有 llm.stream");
    },
  };
  const ctx = {
    reflect,
    logger: () => ({
      info: (message) => logs.push(String(message)),
      warn: (message) => logs.push(String(message)),
      error: (message) => logs.push(String(message)),
    }),
    inject(names, register) {
      // 只允许声明宿主一定有的那两个服务：声明不存在的服务会让 fiber 停在 PENDING。
      const declared = Array.isArray(names) && (names.indexOf("systemPrompt") >= 0 || names.indexOf("llm") >= 0);
      if (assertHook) assertHook(declared, "[host] 只按需等待 systemPrompt / llm");
      if (!declared) throw new Error("只按需等待 systemPrompt / llm，实际声明了：" + JSON.stringify(names));
      const scope = {
        reflect,
        systemPrompt: {
          section: (spec) => {
            sections.push(spec);
            return () => {};
          },
        },
        on(event, handler) {
          handlers.set("scope:" + event, handler);
          return () => {};
        },
        llm: options.llm || defaultLlm,
      };
      register(scope);
      return () => {};
    },
    on(event, handler) {
      handlers.set(event, handler);
      return () => {};
    },
  };
  if (options.agents !== undefined) ctx.agents = options.agents;
  return { ctx, sections, handlers, logs, services, reflect };
}

/** 一个"活"的 volatile 配置：读到的是同一个 box 的当前值（模拟 Live 更新）。 */
export function createLiveConfig(box) {
  return {
    get speedTier() {
      return { get: () => box.tier };
    },
  };
}

/* ───────────────────────────── 假 llm 服务 ───────────────────────────── */

/** 一段完整的文本流（宿主只认这几类 chunk）。 */
export async function* streamOf(text) {
  yield { type: "block-start", index: 0, blockType: "text" };
  yield { type: "text-delta", index: 0, text };
  yield { type: "block-end", index: 0, block: { type: "text", text } };
  yield { type: "finish", reason: { kind: "stop" } };
}

/** 只有 finish 的流（模拟上游直接失败 / 空回答）。 */
export async function* finishStream(reason = { kind: "stop" }) {
  yield { type: "finish", reason };
}

/** 把一条异步流抽干成数组。 */
export async function collect(iterable) {
  const chunks = [];
  for await (const chunk of iterable) chunks.push(chunk);
  return chunks;
}

/**
 * 假 llm 服务。
 *
 * @param options.providers  `() => [{id, name}]` 或直接数组
 * @param options.models     `(provider) => [{provider, id, name}]`
 * @param options.reply      `(request, llm) => AsyncIterable` —— 每次 stream 的产出
 * @param options.prepareCall true → 也提供 prepareCall（适配器会优先走它）
 */
export function createLlm(options = {}) {
  const calls = [];
  const prepared = [];
  const llm = {
    calls,
    prepared,
    listProviders: () => (typeof options.providers === "function" ? options.providers() : options.providers || []),
    listModels: async (provider) => (typeof options.models === "function" ? options.models(provider) : []),
    stream(request) {
      calls.push(request);
      if (typeof options.reply !== "function") return streamOf(request.provider + "|" + request.model);
      return options.reply(request, llm);
    },
  };
  if (options.prepareCall === true) {
    llm.prepareCall = (config, signal) => {
      prepared.push({ config, signal });
      return { stream: (request) => llm.stream(request) };
    };
  }
  return llm;
}

/* ───────────────────────────── 假 Agent / 团队 ───────────────────────────── */

/** 假工具表（Set）：里面列的是"真的注册过"的工具名。 */
export function createToolRegistry(names = []) {
  return new Set(names);
}

/**
 * 假 Agent（per-agent tools 作用域）：`registry` 传 null 时模拟"没有 tools 服务"。
 * `calls` 记录 restrict 的 allow 列表与摘除动作，供工具裁剪用例断言。
 */
export function createAgent(id, registry = null) {
  const calls = [];
  if (registry === null || registry === undefined) return { id, calls, ctx: {} };
  const tools = {
    get: (toolName) => (registry.has(toolName) ? { name: toolName } : undefined),
    restrict: (filter) => {
      calls.push({ allow: filter.allow.slice() });
      return () => calls.push({ lifted: true });
    },
  };
  return { id, calls, ctx: { tools } };
}

/**
 * 假 Agent（团队用例）：tools.get(name, scope) 只在**传了本 Agent 作用域**时看得见团队工具
 * —— 与真实现一致，漏传 scope 的 BUG 才不会被掩盖。
 *
 * @param options.teamTools    团队工具名列表
 * @param options.parentSession 有值 → 该 Agent 是子智能体（teammate / 子代理）
 */
export function createTeamAgent(id, teamTools = [], extra = {}) {
  /* 两种写法都认：createTeamAgent(id, ["spawn_teammate"]) 或
     createTeamAgent(id, { teamTools: [...], parentSession: "..." })。 */
  const asArray = Array.isArray(teamTools);
  const list = asArray ? teamTools : teamTools.teamTools || [];
  const options = asArray ? extra : teamTools;
  const agent = { id, ctx: {} };
  agent.ctx.tools = {
    get: (name, scope) => (scope === agent && list.indexOf(name) >= 0 ? { name } : undefined),
  };
  if (options.parentSession !== undefined) agent.session = { header: { parentSession: options.parentSession } };
  return agent;
}

/** 假 agents 服务：`agents.get(sessionId)`。 */
export function createAgentsService(agents = []) {
  return {
    get: (id) => agents.find((agent) => agent.id === id),
    list: () => agents.slice(),
  };
}

/** 假「智能体团队」服务：成员名单 / 共享任务板。 */
export function createTeamService(options = {}) {
  return {
    listMembers: () => (typeof options.listMembers === "function" ? options.listMembers() : []),
    listTasks: () => (typeof options.listTasks === "function" ? options.listTasks() : []),
  };
}

/** 本测试台自检：定位真实产物（客户端审计用例要用）。 */
export function clientBundlePath() {
  return fileURLToPath(new URL("../lib/client.js", import.meta.url));
}
