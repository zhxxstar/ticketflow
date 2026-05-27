## ADDED Requirements

### Requirement: View assigned tickets
完成者 SHALL 能在工作台中看到已调度给自己且尚未完成的工单。

#### Scenario: Completer sees assigned ticket
- **WHEN** 调度者将工单指派给 "张工"，切换到完成者工作台
- **THEN** 完成者工作台"待处理工单"列表中显示该工单，状态为"已调度"

### Requirement: Start working on ticket
完成者 SHALL 能将状态为"已调度"的工单推进到"处理中"。

#### Scenario: Start working
- **WHEN** 完成者点击某条"已调度"工单的"开始处理"按钮
- **THEN** 该工单状态变为"处理中"，按钮变为"标记完成"

### Requirement: Complete a ticket
完成者 SHALL 能将状态为"处理中"的工单推进到"已完成"。

#### Scenario: Mark as done
- **WHEN** 完成者点击某条"处理中"工单的"标记完成"按钮
- **THEN** 该工单状态变为"已完成"，记录完成时间，从待处理列表移到已完成列表
