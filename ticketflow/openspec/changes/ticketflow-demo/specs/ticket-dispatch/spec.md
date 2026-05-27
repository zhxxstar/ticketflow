## ADDED Requirements

### Requirement: View pending tickets
调度者 SHALL 能在工作台中看到所有状态为"待调度"的工单列表，包含标题、优先级、提交者和提交时间。

#### Scenario: Dispatcher sees pending tickets
- **WHEN** 提交者提交了一条工单，调度者切换到调度者工作台
- **THEN** 调度者工作台"待调度工单"列表中显示该工单

### Requirement: Assign ticket to completer
调度者 SHALL 能将待调度工单指派给一个处理人，指派后工单状态变为"已调度"。

#### Scenario: Successfully assign a ticket
- **WHEN** 调度者点击某条待调度工单的"指派"按钮，并选择处理人 "张工"
- **THEN** 该工单状态变为"已调度"，处理人设为"张工"，从待调度列表移到已调度列表

#### Scenario: Cancel assignment
- **WHEN** 调度者点击"指派"后未选择处理人
- **THEN** 不进行任何状态变更
