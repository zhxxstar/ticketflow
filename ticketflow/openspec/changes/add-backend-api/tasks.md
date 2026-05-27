## 1. 项目配置

- [ ] 1.1 安装后端依赖：express、sql.js、cors
- [ ] 1.2 在 package.json 中添加 "start": "node src/server.js" 启动脚本

## 2. 后端服务骨架

- [ ] 2.1 创建 src/ 目录和 src/server.js 文件
- [ ] 2.2 配置 Express 服务器（引入 express、cors、express.json 中间件）
- [ ] 2.3 配置静态文件托管（托管 public/ 目录）
- [ ] 2.4 启动 HTTP 服务器监听端口 3000，验证控制台输出启动信息

## 3. 数据库层

- [ ] 3.1 创建 data/ 目录用于存放数据库文件
- [ ] 3.2 使用 sql.js 初始化 SQLite 数据库（首次启动时建表，后续启动加载已有文件）
- [ ] 3.3 定义 tickets 表结构（id、title、description、priority、submitter、status、assignee、created_at、updated_at、completed_at）
- [ ] 3.4 实现 saveDatabase 函数，每次写操作后将数据持久化到文件

## 4. API 接口

- [ ] 4.1 实现 POST /api/tickets（创建工单，验证标题必填）
- [ ] 4.2 实现 GET /api/tickets（查询所有工单，支持 ?status= 过滤）
- [ ] 4.3 实现 PATCH /api/tickets/:id/dispatch（调度指派，验证 pending 状态）
- [ ] 4.4 实现 PATCH /api/tickets/:id/start（开始处理，验证 dispatched 状态）
- [ ] 4.5 实现 PATCH /api/tickets/:id/complete（标记完成，验证 doing 状态，记录 completed_at）

## 5. 前端改造

- [ ] 5.1 将 index.html 移动到 public/ 目录
- [ ] 5.2 将 localStorage 数据读写替换为 fetch 调用后端 API
- [ ] 5.3 为所有 API 操作添加成功/失败提示（toast 消息）

## 6. 集成验证

- [ ] 6.1 启动服务，验证前端页面可正常访问
- [ ] 6.2 通过前端提交工单，验证数据存入 SQLite 数据库
- [ ] 6.3 完整走通三角色主流程（提交 → 调度 → 开始处理 → 标记完成）
- [ ] 6.4 重启服务后验证数据持久化（之前创建的工单仍在）
