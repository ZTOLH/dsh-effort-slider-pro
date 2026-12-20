/** Fast Mode 纯函数回归测试：宿主回环代理的注入边界与请求体保真。 */
import assert from "node:assert/strict";
import { FAST_MODE_MODELS, FAST_MODE_TIER, FAST_PROXY_BASE_URL, FAST_PROXY_ORIGIN, TEAMOROUTER_UPSTREAM_V1, buildUpstreamBody, shouldInjectFastMode } from "../lib/fast-proxy.js";

let passed = 0;
function check(name, fn) { fn(); passed += 1; console.log(`  ok   ${name}`); }
const expectedModels = ["gpt-5.6-sol", "gpt-6-sol", "gpt-6-astra", "gpt-6.1-sol", "gpt-6.2-sol", "gpt-6.2-astra", "gpt-6.3-astra"];
const payload = { model: "gpt-6.3-astra", messages: [{ role: "user", content: "只回复 OK" }], stream: true, max_tokens: 16 };
const raw = Buffer.from(JSON.stringify(payload));

check("代理常量固定回环地址与 TeamoRouter 上游", () => {
  assert.equal(FAST_PROXY_ORIGIN, "http://127.0.0.1:17843");
  assert.equal(FAST_PROXY_BASE_URL, "http://127.0.0.1:17843/v1");
  assert.equal(TEAMOROUTER_UPSTREAM_V1, "https://api.teamorouter.ai/v1");
  assert.equal(FAST_MODE_TIER, "fastmode");
});
check("Fast 白名单是七个真实模型 ID", () => {
  assert.deepEqual([...FAST_MODE_MODELS], expectedModels);
  assert.ok(Object.isFrozen(FAST_MODE_MODELS));
});
check("仅 fastmode 档为白名单模型开启注入", () => {
  for (const model of expectedModels) assert.equal(shouldInjectFastMode(FAST_MODE_TIER, model), true, model);
  for (const tier of ["standard", "fast", "ultrafast", "ultra", "", null, undefined, "FASTMODE"]) {
    assert.equal(shouldInjectFastMode(tier, "gpt-6.3-astra"), false, String(tier));
  }
});
check("带后缀、大小写变体、空值和其他模型不注入", () => {
  for (const model of ["gpt-6.3-astra-fast", "gpt-6.3-astra:fast", "gpt-6.3-astra ", "GPT-6.3-ASTRA", "gpt-6-luna", "deepseek-v41-flash", "", null, undefined, 42]) {
    assert.equal(shouldInjectFastMode(FAST_MODE_TIER, model), false, String(model));
  }
});
check("Chat Completions：只加顶层 service_tier，不改消息和其他字段", () => {
  const before = raw.toString("utf8");
  const built = buildUpstreamBody(raw, FAST_MODE_TIER);
  assert.equal(built.injected, true);
  assert.equal(built.parsed, true);
  assert.equal(built.model, "gpt-6.3-astra");
  assert.notEqual(built.body, raw);
  assert.equal(raw.toString("utf8"), before, "不修改调用方缓冲区");
  assert.deepEqual(JSON.parse(built.body.toString("utf8")), { ...payload, service_tier: "fast" });
});
check("Responses：同样支持顶层 service_tier 注入", () => {
  const responses = { model: "gpt-6.1-sol", input: "只回复 OK", stream: true, max_output_tokens: 16 };
  const built = buildUpstreamBody(Buffer.from(JSON.stringify(responses)), FAST_MODE_TIER);
  assert.equal(built.injected, true);
  assert.deepEqual(JSON.parse(built.body.toString("utf8")), { ...responses, service_tier: "fast" });
});
check("Fast 档请求原有的 auto 会被 fast 覆盖，已有 fast 仍为 fast", () => {
  for (const incoming of ["auto", "default", "fast"]) {
    const built = buildUpstreamBody(Buffer.from(JSON.stringify({ ...payload, service_tier: incoming })), FAST_MODE_TIER);
    assert.equal(JSON.parse(built.body.toString("utf8")).service_tier, "fast", incoming);
  }
});
check("标准档和其他档位完全原样，不添加也不覆盖 service_tier", () => {
  for (const tier of ["standard", "fast", "ultrafast", "ultra", "unknown", null]) {
    const built = buildUpstreamBody(raw, tier);
    assert.equal(built.injected, false, String(tier));
    assert.equal(built.body, raw, String(tier));
    assert.deepEqual(JSON.parse(built.body.toString("utf8")), payload);
  }
  const autoBody = Buffer.from(JSON.stringify({ ...payload, service_tier: "auto" }));
  const passthrough = buildUpstreamBody(autoBody, "standard");
  assert.equal(passthrough.body, autoBody);
  assert.equal(JSON.parse(passthrough.body.toString("utf8")).service_tier, "auto");
});
check("Fast 档但模型不在白名单：原样转发，包括已有 service_tier", () => {
  const other = Buffer.from(JSON.stringify({ ...payload, model: "gpt-6-luna", service_tier: "auto" }));
  const built = buildUpstreamBody(other, FAST_MODE_TIER);
  assert.equal(built.injected, false);
  assert.equal(built.parsed, true);
  assert.equal(built.model, "gpt-6-luna");
  assert.equal(built.body, other);
  const luna = buildUpstreamBody(Buffer.from(JSON.stringify({ ...payload, model: "gpt-6-luna" })), FAST_MODE_TIER);
  assert.equal(luna.injected, false);
  assert.equal(Object.hasOwn(JSON.parse(luna.body.toString("utf8")), "service_tier"), false);
});
check("空体、坏 JSON、非对象 JSON 一律原样且不抛错", () => {
  for (const rawValue of ["", "{broken", "null", "[]", "\"text\"", "42"]) {
    const input = Buffer.from(rawValue);
    const built = buildUpstreamBody(input, FAST_MODE_TIER);
    assert.equal(built.injected, false, rawValue);
    assert.equal(built.body, input, rawValue);
    assert.equal(built.parsed, false, rawValue);
  }
});
check("非法模型字段不触发注入", () => {
  for (const model of [null, 42, ["gpt-6.3-astra"], "x".repeat(201)]) {
    const input = Buffer.from(JSON.stringify({ ...payload, model }));
    const built = buildUpstreamBody(input, FAST_MODE_TIER);
    assert.equal(built.injected, false, String(model));
    assert.equal(built.body, input);
  }
});
console.log(`\nFast Mode 代理纯函数：${passed} 项通过`);