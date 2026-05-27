## Context

TicketFlow 是一个给小团队使用的轻量 ticket 流转系统。当前没有任何工单管理工具，团队成员通过聊天沟通处理事项，容易遗漏和混乱。本项目需要快速交付一个 Demo 版本，证明三角色交接主流程可以跑通。

技术选型：Node.js + Express 后端 + SQLite 数据库 + HTML/CSS/JavaScript 前端。前后端分离架构，通过 RESTful API 通信。

## Goals / Non-Goals

**Goals:**

- 三角色工作台清晰分开（提交者、调度者、完成者）
- 主流程完整跑通：提交 → 调度 → 完成
- 三个工作台共享同一份工单数据，状态一致
- 前后端分离，前端通过 API 与后端通信
- 数据持久化存储在 SQLite 数据库中

**Non-Goals:**

- 不做真实登录/账号系统
- 不做外部通知（邮件、消息推送）
- 不做文件上传
- 不做复杂的权限管理和多租户

## Decisions

**1. 前后端分离架构**
后端提供 RESTful API，前端通过 fetch 调用 API 获取和操作数据。
理由：这是业界标准做法，老师期望看到完整的前后端项目结构，后续扩展性好。

**2. 后端：Node.js + Express**
选择 Express 作为 Web 框架。
理由：Node.js 生态成熟，Express 轻量且文档丰富，适合快速搭建 API。
备选方案：Python Flask / Java Spring → 功能等价，但 Node.js 前后端统一语言，降低学习成本。

**3. 数据库：SQLite**
选择 SQLite 作为数据库。
理由：零配置，数据存在一个 .db 文件中，不需要安装数据库服务，非常适合 Demo 阶段。
备选方案：MySQL / PostgreSQL → 功能更强但需要额外安装配置。

**4. ORM：better-sqlite3**
选择 better-sqlite3 直接操作 SQLite。
理由：轻量、同步 API 简单易懂，适合小项目。不需要引入完整的 ORM（如 Sequelize）增加复杂度。

**5. 顶部角色切换按钮**
通过页面顶部的三个按钮切换角色视角，而非登录。
理由：满足"无真实登录情况下角色分视角"的 Demo 验收要求，操作简单。

**6. 工单状态机：pending → dispatched → doing → done**
四个状态覆盖完整流转链路，每个状态对应一个角色的动作。

## Risks / Trade-offs

- [SQLite 并发写入限制] → SQLite 只支持单写入者。Demo 阶段单人演示无此问题。
- [无用户认证] → API 无鉴权保护。Demo 阶段可接受，MVP 阶段会添加最小登录。
- [同步 API 阻塞] → better-sqlite3 是同步的，高并发时会阻塞。Demo 阶段流量极小无影响。
