## Why

当前 Demo 使用纯前端单页应用，数据存在浏览器 localStorage 中。这导致数据无法持久化（清浏览器就丢了）、无法跨角色共享真实数据、不符合前后端分离的标准架构。需要引入后端服务和数据库，让系统具备真实的 API 层和数据层。

## What Changes

- 新增 Express 后端服务，提供 RESTful API 接口
- 新增 SQLite 数据库，工单数据持久化存储
- 新增 API 接口：创建工单、查询工单、调度指派、开始处理、标记完成
- **BREAKING** 前端从直接操作 localStorage 改为调用后端 API
- 前端页面移到 public/ 目录，由 Express 静态文件服务托管

## Capabilities

### New Capabilities

- `backend-server`: Express 后端服务，启动 HTTP 服务器并提供静态文件托管
- `database`: SQLite 数据库初始化、工单表结构定义、数据持久化读写
- `ticket-api`: RESTful API 接口，覆盖工单的创建、查询、调度、开始处理、标记完成操作

### Modified Capabilities

- `ticket-submission`: 从前端 localStorage 写入改为调用 POST /api/tickets 接口
- `ticket-dispatch`: 从前端状态变更改为调用 PATCH /api/tickets/:id/dispatch 接口
- `ticket-completion`: 从前端状态变更改为调用 PATCH /api/tickets/:id/start 和 PATCH /api/tickets/:id/complete 接口
- `role-workspace`: 从前端 localStorage 读取改为调用 GET /api/tickets 接口获取数据

## Impact

- 新增依赖：express、sql.js、cors
- 新增文件：src/server.js、data/ticketflow.db
- 前端文件移动：index.html → public/index.html
- 项目启动方式变更：从双击 HTML 改为 `npm start` 启动后端服务，浏览器访问 http://localhost:3000
