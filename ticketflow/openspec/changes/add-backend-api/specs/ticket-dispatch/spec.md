## MODIFIED Requirements

### Requirement: View pending tickets
调度者 SHALL 能在工作台中看到所有状态为"待调度"的工单列表。数据通过调用 GET /api/tickets 接口获取，由前端过滤 status 为 pending 的工单。

#### Scenario: Dispatcher sees pending tickets
- **WHEN** 存在一条 pending 状态的工单，调度者切换到调度者工作台
- **THEN** 前端调用 GET /api/tickets 获取数据，调度者工作台"待调度工单"列表中显示该工单

### Requirement: Assign ticket to completer
调度者 SHALL 能将待调度工单指派给一个处理人。前端 SHALL 调用 PATCH /api/tickets/:id/dispatch 接口完成指派。

#### Scenario: Successfully assign a ticket
- **WHEN** 调度者点击某条待调度工单的"指派"按钮，选择处理人 "张工"
- **THEN** 前端调用 PATCH /api/tickets/:id/dispatch 接口，成功后工单从待调度列表移到已调度列表

#### Scenario: Cancel assignment
- **WHEN** 调度者点击"指派"后未选择处理人
- **THEN** 不发送 API 请求，不进行任何状态变更
