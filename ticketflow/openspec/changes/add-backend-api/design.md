## Context

当前 TicketFlow Demo 是纯前端应用，所有数据存储在浏览器 localStorage 中。需要引入后端服务层和数据持久化层，使系统具备真实的 API 通信和数据库存储能力。这是从"纯前端演示"到"前后端分离架构"的升级。

## Goals / Non-Goals

**Goals:**

- 建立 Express 后端服务，提供 RESTful API
- 使用 SQLite 数据库持久化工单数据
- 前端通过 API 与后端通信，不再直接操作 localStorage
- 保持现有功能不变，仅替换数据层和通信方式

**Non-Goals:**

- 不做用户认证和鉴权
- 不做 API 版本管理
- 不做请求限流和错误中间件
- 不做数据库连接池（SQLite 单连接即可）

## Decisions

**1. Web 框架：Express**
选择 Express 作为 HTTP 服务器框架。
理由：Node.js 生态最成熟的 Web 框架，文档丰富，社区庞大，适合快速搭建 API。
备选方案：Koa（更轻量但中间件生态不如 Express）、Fastify（性能更好但对 Demo 来说过度）。

**2. 数据库：SQLite + sql.js**
选择 sql.js（SQLite 的纯 JavaScript 实现，无需编译原生模块）。
理由：better-sqlite3 需要编译原生模块，在当前环境遇到权限问题；sql.js 纯 JS 实现，跨平台零配置，API 兼容 SQLite 语法。
备选方案：better-sqlite3（性能更好但安装需要 node-gyp 编译）、lowdb（纯 JSON 文件但不是真正的数据库）。

**3. API 风格：RESTful**
使用标准 REST 风格设计 API。
- POST /api/tickets — 创建工单
- GET /api/tickets — 查询工单（支持 ?status= 过滤）
- PATCH /api/tickets/:id/dispatch — 调度指派
- PATCH /api/tickets/:id/start — 开始处理
- PATCH /api/tickets/:id/complete — 标记完成
理由：REST 是业界标准，语义清晰，老师期望看到标准 API 设计。

**4. 前端部署：Express 静态文件托管**
前端文件放在 public/ 目录，由 Express 托管。
理由：前后端同端口部署，避免跨域配置问题，Demo 阶段最简方案。

**5. 数据库文件位置：data/ticketflow.db**
数据库文件放在项目根目录的 data/ 文件夹下。
理由：与代码分离，方便管理，也不会被 git 误提交。

## Risks / Trade-offs

- [sql.js 性能] → sql.js 是同步 API 且在内存中运行，高并发场景不适用。Demo 阶段流量极小可接受。
- [数据文件丢失] → ticketflow.db 是单文件数据库，误删则数据全丢。可通过定期备份缓解，Demo 阶段可接受。
- [无输入验证] → 当前 API 仅做最小验证（标题必填）。MVP 阶段需加强。
