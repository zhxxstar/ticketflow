## ADDED Requirements

### Requirement: Switch between role workspaces
系统 SHALL 提供三个角色工作台的切换入口：提交者工作台、调度者工作台、完成者工作台。

#### Scenario: Switch to dispatcher workspace
- **WHEN** 用户点击"调度者工作台"按钮
- **THEN** 页面切换到调度者工作台视图，显示待调度和已调度工单

#### Scenario: Switch to completer workspace
- **WHEN** 用户点击"完成者工作台"按钮
- **THEN** 页面切换到完成者工作台视图，显示待处理和已完成工单

### Requirement: Cross-role data consistency
三个工作台 SHALL 看到同一条工单的同一次流转状态。

#### Scenario: Status visible across roles
- **WHEN** 完成者将工单标记为"已完成"，提交者切换到提交者工作台
- **THEN** 提交者工作台中该工单的状态显示为"已完成"

### Requirement: Submitter sees their tickets
提交者工作台 SHALL 显示提交者提交的所有工单及其当前状态、处理人、更新时间。

#### Scenario: Submitter views ticket progress
- **WHEN** 提交者提交了工单，且调度者已指派、完成者已标记完成
- **THEN** 提交者工作台列表中该工单显示状态"已完成"、处理人姓名、更新时间
