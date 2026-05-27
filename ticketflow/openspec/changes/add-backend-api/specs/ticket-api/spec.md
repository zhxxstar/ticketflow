## ADDED Requirements

### Requirement: Create ticket API
系统 SHALL 提供 POST /api/tickets 接口，接收 title、description、priority 字段，创建一条新工单并返回工单 ID。

#### Scenario: Successfully create a ticket
- **WHEN** 客户端发送 POST /api/tickets，body 为 {"title":"投影仪坏了","description":"3楼会议室","priority":"high"}
- **THEN** 系统返回 HTTP 201，body 为 {"id":1,"message":"工单创建成功"}，数据库中新增一条 status 为 pending 的工单

#### Scenario: Create ticket without title
- **WHEN** 客户端发送 POST /api/tickets，body 中无 title 或 title 为空
- **THEN** 系统返回 HTTP 400，body 为 {"error":"标题不能为空"}

### Requirement: Query tickets API
系统 SHALL 提供 GET /api/tickets 接口，返回所有工单列表。支持 ?status= 参数按状态过滤。

#### Scenario: Query all tickets
- **WHEN** 客户端发送 GET /api/tickets
- **THEN** 系统返回 HTTP 200，body 为所有工单的 JSON 数组，按创建时间倒序排列

#### Scenario: Query tickets by status
- **WHEN** 客户端发送 GET /api/tickets?status=pending
- **THEN** 系统返回 HTTP 200，body 仅包含 status 为 pending 的工单

### Requirement: Dispatch ticket API
系统 SHALL 提供 PATCH /api/tickets/:id/dispatch 接口，接收 assignee 字段，将工单状态从 pending 变为 dispatched 并设置处理人。

#### Scenario: Successfully dispatch a ticket
- **WHEN** 客户端发送 PATCH /api/tickets/1/dispatch，body 为 {"assignee":"张工"}，工单 1 状态为 pending
- **THEN** 系统返回 HTTP 200，body 为 {"message":"指派成功"}，工单 1 状态变为 dispatched，assignee 设为 "张工"

#### Scenario: Dispatch non-pending ticket
- **WHEN** 客户端尝试调度一条状态不是 pending 的工单
- **THEN** 系统返回 HTTP 400，body 为 {"error":"只能调度待调度状态的工单"}

### Requirement: Start ticket API
系统 SHALL 提供 PATCH /api/tickets/:id/start 接口，将工单状态从 dispatched 变为 doing。

#### Scenario: Successfully start a ticket
- **WHEN** 客户端发送 PATCH /api/tickets/1/start，工单 1 状态为 dispatched
- **THEN** 系统返回 HTTP 200，body 为 {"message":"已开始处理"}，工单 1 状态变为 doing

#### Scenario: Start non-dispatched ticket
- **WHEN** 客户端尝试开始处理一条状态不是 dispatched 的工单
- **THEN** 系统返回 HTTP 400，body 为 {"error":"只能开始处理已调度状态的工单"}

### Requirement: Complete ticket API
系统 SHALL 提供 PATCH /api/tickets/:id/complete 接口，将工单状态从 doing 变为 done 并记录完成时间。

#### Scenario: Successfully complete a ticket
- **WHEN** 客户端发送 PATCH /api/tickets/1/complete，工单 1 状态为 doing
- **THEN** 系统返回 HTTP 200，body 为 {"message":"已标记完成"}，工单 1 状态变为 done，completed_at 被填入当前时间

#### Scenario: Complete non-doing ticket
- **WHEN** 客户端尝试完成一条状态不是 doing 的工单
- **THEN** 系统返回 HTTP 400，body 为 {"error":"只能完成处理中状态的工单"}
