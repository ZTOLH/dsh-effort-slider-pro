/**
 * Fast Mode 本地桥：DSH 的 OpenAI 适配层不发送 service_tier，这里用回环 HTTP 代理补上。
 *
 * 只监听 127.0.0.1；只把 TeamoRouter 的 /v1/* 请求原样转发到固定上游。
 * 仅当插件速度档为 fastmode 且当前模型在 TeamoRouter 的 Fast 白名单中时，
 * 才在 Chat Completions / Responses 请求体的最外层加入 service_tier: "fast"。
 * 其它档位、模型、端点一律原样透传；不读取或落盘任何 API Key。
 */
import { createServer } from "node:http";
import { Agent as HttpsAgent, request as httpsRequest } from "node:https";

export const FAST_MODE_TIER = "fastmode";
export const FAST_PROXY_HOST = "127.0.0.1";
export const FAST_PROXY_PORT = 17843;
export const FAST_PROXY_ORIGIN = `http://${FAST_PROXY_HOST}:${FAST_PROXY_PORT}`;
export const FAST_PROXY_BASE_URL = `${FAST_PROXY_ORIGIN}/v1`;
export const FAST_PROXY_HEALTH_PATH = "/__dsh_fastmode/health";
export const TEAMOROUTER_UPSTREAM_V1 = "https://api.teamorouter.ai/v1";
/** TeamoRouter 定价元数据中带 service_tier:"fast" 的七个真实基础模型 ID。 */
export const FAST_MODE_MODELS = Object.freeze([
  "gpt-5.6-sol", "gpt-6-sol", "gpt-6-astra", "gpt-6.1-sol",
  "gpt-6.2-sol", "gpt-6.2-astra", "gpt-6.3-astra",
]);
const FAST_API_PATHS = new Set(["/v1/chat/completions", "/v1/responses"]);
const MAX_REQUEST_BYTES = 256 * 1024 * 1024;
const MAX_TIER_CAPTURE_CHARS = 128 * 1024;
const PROXY_STATE = Symbol.for("dsh-effort-slider-pro.fastmode-proxy.v1");
const HOP_BY_HOP = new Set(["connection", "keep-alive", "proxy-connection", "proxy-authenticate", "proxy-authorization", "te", "trailer", "transfer-encoding", "upgrade"]);

/** 判断这次请求是否应开启 Fast；纯函数，供代理与离线测试共用。 */
export function shouldInjectFastMode(tier, model) {
  return tier === FAST_MODE_TIER && typeof model === "string" && FAST_MODE_MODELS.includes(model);
}

/**
 * 给定原始 JSON 字节和当前速度档，返回实际要转发的字节与诊断信息。
 * 不改调用方对象；解析失败时原样透传，避免代理破坏本可成功的请求。
 */
export function buildUpstreamBody(rawBody, tier) {
  const original = Buffer.isBuffer(rawBody) ? rawBody : Buffer.from(rawBody || "");
  const result = { body: original, model: null, injected: false, parsed: false };
  if (original.length === 0) return result;
  let payload;
  try { payload = JSON.parse(original.toString("utf8")); } catch { return result; }
  if (payload === null || typeof payload !== "object" || Array.isArray(payload)) return result;
  result.parsed = true;
  result.model = typeof payload.model === "string" && payload.model.length <= 200 ? payload.model : null;
  if (!shouldInjectFastMode(tier, result.model)) return result;
  payload.service_tier = "fast";
  result.body = Buffer.from(JSON.stringify(payload), "utf8");
  result.injected = true;
  return result;
}

function readTierSafe(state) {
  try { const value = state.readTier(); return typeof value === "string" ? value : "standard"; } catch { return "standard"; }
}

function writeJson(res, status, value, extraHeaders) {
  if (res.headersSent) { try { res.end(); } catch { /* ignore */ } return; }
  const data = Buffer.from(JSON.stringify(value), "utf8");
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "content-length": String(data.length), "cache-control": "no-store", ...(extraHeaders || {}) });
  res.end(data);
}

function publicStatus(state) {
  return {
    ok: true, service: "dsh-effort-slider-pro-fastmode", version: 1,
    proxyBaseUrl: FAST_PROXY_BASE_URL, upstreamBaseUrl: TEAMOROUTER_UPSTREAM_V1,
    tier: readTierSafe(state), fastActive: readTierSafe(state) === FAST_MODE_TIER,
    eligibleModels: [...FAST_MODE_MODELS], lastRequest: state.lastRequest || null,
    forwardedRequests: state.forwardedRequests || 0, injectedRequests: state.injectedRequests || 0,
  };
}

function newState() {
  return { server: null, ready: null, readTier: () => "standard", log: () => {}, lastError: null, lastRequest: null, forwardedRequests: 0, injectedRequests: 0 };
}

function getState() {
  const root = globalThis;
  if (!root[PROXY_STATE]) root[PROXY_STATE] = newState();
  return root[PROXY_STATE];
}

async function readRequestBody(req) {
  const chunks = []; let size = 0;
  for await (const chunk of req) {
    const part = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += part.length;
    if (size > MAX_REQUEST_BYTES) { const error = new Error("request body too large"); error.code = "FAST_PROXY_BODY_TOO_LARGE"; throw error; }
    chunks.push(part);
  }
  return Buffer.concat(chunks, size);
}

function makeTierCapture(requestRecord) {
  let captured = "";
  const pattern = /["']service_tier["']\s*:\s*["']([^"']+)["']/g;
  return {
    push(chunk) {
      try {
        captured += chunk.toString("utf8");
        if (captured.length > MAX_TIER_CAPTURE_CHARS) captured = captured.slice(-MAX_TIER_CAPTURE_CHARS);
      } catch { /* 诊断失败不影响响应流 */ }
    },
    finish() {
      try {
        pattern.lastIndex = 0; let match; let last = null;
        while ((match = pattern.exec(captured)) !== null) last = match[1];
        if (last !== null) requestRecord.upstreamServiceTier = last;
      } catch { /* ignore */ }
    },
  };
}

async function handleProxyRequest(state, req, res) {
  let incoming;
  try { incoming = new URL(req.url || "/", FAST_PROXY_ORIGIN); } catch { writeJson(res, 400, { error: { message: "invalid request URL", type: "proxy_error" } }); return; }
  if (incoming.pathname === FAST_PROXY_HEALTH_PATH) {
    if (req.method !== "GET" && req.method !== "HEAD") { writeJson(res, 405, { error: { message: "GET only", type: "proxy_error" } }); return; }
    writeJson(res, 200, publicStatus(state), { "access-control-allow-origin": "*" });
    return;
  }
  if (!incoming.pathname.startsWith("/v1/")) { writeJson(res, 404, { error: { message: "Fast Mode proxy only forwards TeamoRouter /v1/*", type: "proxy_error" } }); return; }
  let rawBody;
  try { rawBody = await readRequestBody(req); } catch (error) {
    if (error && error.code === "FAST_PROXY_BODY_TOO_LARGE") writeJson(res, 413, { error: { message: "request body is too large for the Fast Mode proxy", type: "proxy_error" } });
    else if (!res.destroyed) writeJson(res, 400, { error: { message: "could not read request body", type: "proxy_error" } });
    return;
  }
  const method = String(req.method || "GET").toUpperCase();
  const tier = readTierSafe(state);
  let body = rawBody; let model = null; let injected = false; let eligible = false;
  if (method === "POST" && FAST_API_PATHS.has(incoming.pathname) && rawBody.length > 0) {
    const encoding = String(req.headers["content-encoding"] || "").trim().toLowerCase();
    if (encoding === "" || encoding === "identity") {
      const built = buildUpstreamBody(rawBody, tier);
      model = built.model; body = built.body; injected = built.injected;
      eligible = shouldInjectFastMode(tier, model);
    }
  }
  const outgoingHeaders = {};
  for (const [name, value] of Object.entries(req.headers)) {
    const lower = name.toLowerCase();
    if (value === undefined || lower === "host" || lower === "content-length" || HOP_BY_HOP.has(lower)) continue;
    outgoingHeaders[lower] = value;
  }
  outgoingHeaders["content-length"] = String(body.length);
  const record = { at: new Date().toISOString(), method, path: incoming.pathname, model, tier, injected, eligibleInFastMode: eligible, status: null, upstreamServiceTier: null };
  state.lastRequest = record; state.forwardedRequests = (state.forwardedRequests || 0) + 1;
  if (injected) { state.injectedRequests = (state.injectedRequests || 0) + 1; state.log(`Fast Mode：已为 ${model} 的 ${incoming.pathname} 加入 service_tier=fast`); }
  else if (eligible === false && tier === FAST_MODE_TIER && FAST_API_PATHS.has(incoming.pathname) && model !== null && !FAST_MODE_MODELS.includes(model) && method === "POST") {
    record.note = "model not on Fast allowlist: forwarded unchanged";
  }
  /** @type {import("node:http").ClientRequest | null} */
  let upstream = null;
  let settled = false;
  const finish = () => { settled = true; };
  try {
    upstream = httpsRequest(`${TEAMOROUTER_UPSTREAM_V1}${incoming.pathname.slice("/v1".length)}${incoming.search}`, { method, headers: outgoingHeaders, agent: state.agent }, (upstreamRes) => {
      record.status = upstreamRes.statusCode || null;
      const capture = makeTierCapture(record);
      upstreamRes.on("data", (chunk) => capture.push(chunk));
      upstreamRes.on("end", () => { capture.finish(); finish(); if (!res.destroyed) res.end(); });
      upstreamRes.on("error", () => { finish(); if (!res.destroyed) res.destroy(); });
      upstreamRes.on("aborted", () => { finish(); if (!res.destroyed) res.destroy(); });
      const responseHeaders = {};
      for (const [name, value] of Object.entries(upstreamRes.headers)) {
        const lower = name.toLowerCase();
        if (value === undefined || HOP_BY_HOP.has(lower)) continue;
        responseHeaders[lower] = value;
      }
      try { res.writeHead(upstreamRes.statusCode || 502, upstreamRes.statusMessage || undefined, responseHeaders); } catch { res.writeHead(upstreamRes.statusCode || 502); }
      res.flushHeaders();
      upstreamRes.pipe(res);
    });
    upstream.on("error", (error) => {
      if (!settled) { record.error = error && error.code ? String(error.code) : "upstream error"; finish(); }
      if (!res.destroyed) {
        if (!res.headersSent) writeJson(res, 502, { error: { message: "Fast Mode 本地代理无法连接 TeamoRouter，请检查网络或稍后重试", type: "proxy_error" } });
        else res.destroy();
      }
    });
    req.on("aborted", () => { try { if (upstream) upstream.destroy(); } catch { /* ignore */ } });
    res.on("close", () => { if (!res.writableEnded) { try { if (upstream) upstream.destroy(); } catch { /* ignore */ } } });
    if (body.length > 0) upstream.write(body);
    upstream.end();
  } catch (error) {
    if (upstream) { try { upstream.destroy(); } catch { /* ignore */ } }
    record.error = error && error.code ? String(error.code) : "proxy error";
    if (!res.headersSent) writeJson(res, 502, { error: { message: "Fast Mode 本地代理发生错误", type: "proxy_error" } });
  }
}

/** 启动或复用单例代理；HMR 重载时旧实例仍共享同一个 server 与最新档位读取器。 */
export function ensureFastProxy(options = {}) {
  const state = getState();
  if (typeof options.readTier === "function") state.readTier = options.readTier;
  if (typeof options.log === "function") state.log = options.log;
  if (state.server && state.server.listening) return Promise.resolve({ ok: true, status: publicStatus(state), reused: true });
  if (state.ready) return state.ready;
  state.ready = new Promise((resolve) => {
    let answered = false;
    const done = (result) => { if (!answered) { answered = true; resolve(result); } };
    if (!state.agent) state.agent = new HttpsAgent({ keepAlive: true, maxSockets: 64 });
    const server = createServer((req, res) => {
      handleProxyRequest(state, req, res).catch((error) => {
        try { state.log(`Fast Mode 代理请求失败：${error && error.code ? error.code : String(error)}`); } catch { /* ignore */ }
        if (!res.headersSent) writeJson(res, 500, { error: { message: "Fast Mode 本地代理发生内部错误", type: "proxy_error" } }); else if (!res.destroyed) res.destroy();
      });
    });
    state.server = server;
    server.on("clientError", (_error, socket) => { try { socket.end("HTTP/1.1 400 Bad Request\r\n\r\n"); } catch { /* ignore */ } });
    server.on("error", (error) => {
      state.lastError = error && error.code ? error.code : String(error);
      state.ready = null; state.server = null;
      try { state.log(`Fast Mode 本地代理启动失败：${state.lastError}`); } catch { /* ignore */ }
      done({ ok: false, error: state.lastError });
    });
    server.listen(FAST_PROXY_PORT, FAST_PROXY_HOST, () => {
      state.lastError = null;
      try { state.log(`Fast Mode 本地代理就绪：${FAST_PROXY_BASE_URL}（仅回环）`); } catch { /* ignore */ }
      done({ ok: true, status: publicStatus(state), reused: false });
    });
  });
  return state.ready;
}

/** 测试和诊断用：不启动任何服务，只读本进程内的代理状态。 */
export function getFastProxyDiagnostics() { return publicStatus(getState()); }
