# 贡献者

> GitHub 的 [Contributors 图](https://github.com/ZTOLH/dsh-effort-slider-pro/graphs/contributors) 是按 commit 自动统计的 ✓，无法手动添加 ✗。
> 这份名单是**人工维护**的 ✓，按实际参与方式分类 ✓。
> 3.0.0 起本包由两份作品合并：**dsh-codex-effort-slider 2.0.4** 与 **dsh-think-speed 1.11.0**。下面把两边的参与者和本次合并分开列清楚。

## 维护

- **Microqian2th** —— dsh-codex-effort-slider 作者、维护者、视觉与交互决策、发布把关 ✓
- **ZTOLH** —— dsh-think-speed 改编作者；dsh-effort-slider-pro 的合并发起、发布与维护 ✓

## AI 协作（上游 2.0.4 的外观与交互）

| 角色 | 名称 | 参与方式 |
| --- | --- | --- |
| 代码实现 | <picture><source media="(prefers-color-scheme: dark)" srcset="preview/codex-icon-dark.png"><img src="preview/codex-icon.png" alt="" width="24" height="24"></picture> **6.2 Astra**（GPT / Codex） | 2.0.0 的外观自定义、粒子形状与特效层、Auto 装饰模式、粒子逻辑重构、性能改动移植、preview 交互页 ✓ |
| 试玩、文档与验证 | <picture><source media="(prefers-color-scheme: dark)" srcset="preview/codex-icon-dark.png"><img src="preview/codex-icon.png" alt="" width="24" height="24"></picture> **6.2 Sol**（GPT / Codex） | 重构在线试玩、更新 README 与功能演示、验证插件稳定性 |
| 审阅与发布 | <img src="preview/deepseek-icon.png" alt="" width="24" height="24"> **DeepSeek Harness · lead** | 代码审阅（回归与契约检查）、issue/PR 回复、npm 与 GitHub Release 发布、文档与交接 ✓ |

## 社区贡献（上游 2.0.x）

| 贡献者 | 贡献 |
| --- | --- |
| **CherryMian** | #24：定位并修复拖动期的 layout thrashing（MutationObserver rAF 防抖）✓ |
| **Joey0609** | #26：兼容 Codex 订阅的多行菜单，菜单不再被 resize 关闭 ✓ |
| **Mortal520** | #27：拖动 1:1 跟手 / 零重渲染方案 ✓（方向被采纳并实测，因删除了「档位 → 视觉」渲染通道未直接合并 ✗） |
| **kevindawn11-hash** | #32：把席位查询限定到 composer 子树内，消除长会话流式输出时的全文档查询 ✓（已移植进 2.0.0 ✓） |
| **Yutai233** | #22：预览与宿主提交解耦的探索 ✓（已被后续的零写回方案覆盖） |
| **jackgucarbon** | #21：DeepSeek 鲸鱼蓝细轨 + 深海极光星尘的视觉提案 ✓（形状与特效思路有参考） |

## 问题反馈（上游 2.0.x）

以下同学的报告直接推动了修复 ✓：

| 反馈者 | 报告 |
| --- | --- |
| **GUO** | #6：滑条显示异常 ✓ |
| **LYCharon** / **sixzjd** / **baolongzhanshi1873** | #31：模型按钮彩环的入口与开关位置 ✓ |
| **wulutuolaman-username** | #30：Auto 档位不该占用滑条 ✓（促成了 2.0.0 的 Auto 装饰模式） |
| **Ladersbt** | #28：彩环被描到别的按钮上 ✓ |
| **Dobby-IF** | #29：升级说明确认 ✓ |

## dsh-think-speed 的改编（1.x）

| 参与者 | 参与方式 |
| --- | --- |
| **ZTOLH** | 在 dsh-codex-effort-slider 之上改编出 dsh-think-speed：速度三档（后改名「标准 / 减少思考 / 没有思考」）、基准档防棘轮、宿主系统提示词与工具预算、没有思考档的工具表裁剪、Ultra 档与小组讨论设置页、成员失败补位与冷却台账、工具调用透传、智能体团队让位、思考档位自动适配、Bun 依赖说明与全部文档 ✓ |
| **DeepSeek Harness · lead** | 讨论链路与宿主通道的调试、回归验证与发布把关 ✓ |

该改编沿用上游的 MIT 许可与版权行（`Copyright (c) 2026 dsh-codex-effort-slider contributors`），没有另立版权人。

## 合并与再造（3.0.0）

- **合并范围**：以上游 2.0.4 的客户端（滑条、DOM 桥、运动引擎、外观设置面板、Auto 装饰）为基线，并入 dsh-think-speed 的速度档数据层与速度行、小组讨论设置页，以及它的整个宿主半边（五条通道：系统提示词、工具预算、工具裁剪、讨论拦截、团队提示词）；3.1.0 起再加 Fast Mode 回环代理，共六条。
- **合并施工**：DeepSeek Harness · lead 负责合并设计与审阅；AI 协作完成客户端合流、宿主五通道、离线测试与打包。
- **去重与再造**：两套设置键合并为一张 schema 并做一次只读迁移；两套单实例守卫与包名前缀统一为 `dsh-effort-slider-pro`；两边的离线测试合并进同一套 `test/harness.mjs`。
- **行为契约出处保留**：下面这些编号是「为什么代码长这样」的出处，改动相关逻辑前先读它们 —— #24（拖动期 rAF 防抖）、#26（多行菜单兼容）、#27（1:1 跟手与零重渲染）、#28（彩环只能描当前按钮）、#30（Auto 不占滑条）、#32（席位查询限定 composer）、#21/#22（视觉与预览解耦探索）、#6（显示异常）、#29（升级说明）、#31（彩环入口位置）。

## 说明

- 本项目**代码**采用 [MIT](LICENSE) ✓；两份来源与许可出处见 [NOTICE](NOTICE)。
- AI 参与了代码实现与审阅 ✓ —— 未经维护者确认的改动不会合入 ✗。
- 如果你参与了本项目但不在名单里 ✓，欢迎开 PR 补上 ✓。
