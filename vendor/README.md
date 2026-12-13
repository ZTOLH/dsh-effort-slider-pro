# vendor/ — 借用 DSH 自带的两个构建产物

这里放的是 **DSH（DeepSeek Harness）Desktop 安装包内**的两个包的 ESM 产物副本，抄自
`app.asar` 里的同一版本，用来让本插件的宿主半边能声明一个 `dsh-settings` 认得的
**volatile Config**：

| 文件 | 来源 | 版本 | 许可 |
| --- | --- | --- | --- |
| `cosmokit.mjs` | `@deepseek-ai/cosmokit` → `lib/index.js` | 1.8.6 | MIT |
| `schemastery.mjs` | `@deepseek-ai/schemastery` → `lib/index.mjs` | 3.18.5 | MIT |

唯一改动：`schemastery.mjs` 第 1 行把 `from "@deepseek-ai/cosmokit"` 改成
`from "./cosmokit.mjs"`（否则这个文件在插件目录里解析不到裸包名）。

## 为什么要抄一份

DSH 插件的宿主半边需要在 package 里导出 `Config`。`dsh-settings` 会把 `Config`
**当作 schemastery schema** 来投影设置表单（读 `schema.dict` / `schema.meta.volatile` /
`schema.toJSON()`）——手写的 Standard Schema 对象拿不到这些 AST，设置命名空间就不会出现。
而本插件是以 `link:` 装进 profile 的（真实路径在工作区），裸 `import "@deepseek-ai/schemastery"`
在 profile 目录之外解析不到。抄进包内是这类第三方插件的通行做法（其他插件要么装成真目录、
要么同样自带依赖）。

宿主半边是 `await import(...)` 加载它们的（TLA）：加载失败时 `Config` 变成 `undefined`，
插件照常工作，只是速度档不落到请求上——不会把整个插件拖垮。

升级 DSH 后如果这两个包的接口变了，重新从 `app.asar` 抄一份同版本即可。
