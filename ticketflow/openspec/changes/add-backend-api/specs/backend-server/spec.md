## ADDED Requirements

### Requirement: Start HTTP server
系统 SHALL 启动一个 Express HTTP 服务器，监听端口 3000。

#### Scenario: Server starts successfully
- **WHEN** 运行 `npm start` 命令
- **THEN** 服务器在 3000 端口启动，控制台输出 "TicketFlow 服务已启动: http://localhost:3000"

### Requirement: Serve static files
系统 SHALL 托管 public/ 目录下的静态文件。

#### Scenario: Access frontend page
- **WHEN** 浏览器访问 http://localhost:3000
- **THEN** 返回 public/index.html 页面内容

### Requirement: Parse JSON request body
系统 SHALL 使用 express.json() 中间件解析 JSON 格式的请求体。

#### Scenario: Parse JSON body
- **WHEN** 客户端发送 Content-Type: application/json 的请求
- **THEN** 服务器能正确解析 req.body 中的 JSON 数据
