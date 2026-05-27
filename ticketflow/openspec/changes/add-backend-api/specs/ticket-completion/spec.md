## MODIFIED Requirements

### Requirement: View assigned tickets
完成者 SHALL 能在工作台中看到已调度给自己且尚未完成的工单。数据通过调用 GET /api/tickets 接口获取，由前端过滤 status 为 dispatched 或 doing 的工单。

#### Scenario: Completer sees assigned ticket
- **WHEN** 存在一条 dispatched 状态的工单，切换到完成者工作台
- **THEN** 前端调用 GET /api/tickets 获取数据，完成者工作台"待处理工单"列表中显示该工单

### Requirement: Start working on ticket
完成者 SHALL 能将状态为"已调度"的工单推进到"处理中"。前端 SHALL 调用 PATCH /api/tickets/:id/start 接口。

#### Scenario: Start working
- **WHEN** 完成者点击某条"已调度"工单的"开始处理"按钮
- **THEN** 前端调用 PATCH /api/tickets/:id/start 接口，成功后工单状态变为"处理中"，按钮变为"标记完成"

### Requirement: Complete a ticket
完成者 SHALL 能将状态为"处理中"的工单推进到"已完成"。前端 SHALL 调用 PATCH /api/tickets/:id/complete 接口。

#### Scenario: Mark as done
- **WHEN** 完成者点击某条"处理中"工单的"标记完成"按钮
- **THEN** 前端调用 PATCH /api/tickets/:id/complete 接口，成功后工单状态变为"已完成"，从待处理列表移到已完成列表
