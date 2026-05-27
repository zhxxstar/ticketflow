## MODIFIED Requirements

### Requirement: Submit a new ticket
提交者 SHALL 能通过表单提交一条新工单，包含标题（必填）、描述（选填）和优先级（低/中/高）。提交时前端 SHALL 调用 POST /api/tickets 接口，而非直接写入 localStorage。

#### Scenario: Successfully submit a ticket
- **WHEN** 提交者在表单中填写标题 "会议室投影仪坏了"、描述 "3楼会议室投影仪无法开机"、选择优先级 "高"，然后点击"提交"
- **THEN** 前端调用 POST /api/tickets 接口，成功后在提交者工作台的工单列表中显示该工单

#### Scenario: Submit without title
- **WHEN** 提交者未填写标题就点击"提交"
- **THEN** 前端显示提示"请输入标题"，不发送 API 请求
