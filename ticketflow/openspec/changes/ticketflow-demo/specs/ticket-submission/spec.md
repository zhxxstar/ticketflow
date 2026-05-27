## ADDED Requirements

### Requirement: Submit a new ticket
提交者 SHALL 能通过表单提交一条新工单，包含标题（必填）、描述（选填）和优先级（低/中/高）。

#### Scenario: Successfully submit a ticket
- **WHEN** 提交者在表单中填写标题 "会议室投影仪坏了"、描述 "3楼会议室投影仪无法开机"、选择优先级 "高"，然后点击"提交"
- **THEN** 系统生成一条新工单，状态为"待调度"，出现在提交者工作台的工单列表中

#### Scenario: Submit without title
- **WHEN** 提交者未填写标题就点击"提交"
- **THEN** 系统提示"请输入标题"，不创建工单
