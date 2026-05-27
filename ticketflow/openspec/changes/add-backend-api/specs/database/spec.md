## ADDED Requirements

### Requirement: Initialize SQLite database
系统 SHALL 在启动时初始化 SQLite 数据库。如果 data/ticketflow.db 文件不存在，则创建新数据库并建表；如果已存在，则加载已有数据。

#### Scenario: First startup creates database
- **WHEN** 系统首次启动，data/ticketflow.db 不存在
- **THEN** 系统创建 data/ 目录，创建 ticketflow.db 文件，并执行 CREATE TABLE 语句创建 tickets 表

#### Scenario: Subsequent startup loads existing data
- **WHEN** 系统启动，data/ticketflow.db 已存在
- **THEN** 系统加载已有数据库文件，保留之前存储的数据

### Requirement: Tickets table schema
tickets 表 SHALL 包含以下字段：id（自增主键）、title（文本，非空）、description（文本）、priority（文本，默认 medium）、submitter（文本）、status（文本，默认 pending）、assignee（文本）、created_at（文本）、updated_at（文本）、completed_at（文本，默认空）。

#### Scenario: Verify table structure
- **WHEN** 数据库初始化完成
- **THEN** tickets 表存在且包含上述所有字段，字段类型和默认值符合定义

### Requirement: Persist data to file
每次写操作后，系统 SHALL 将数据库内容保存到 data/ticketflow.db 文件。

#### Scenario: Data persists after write
- **WHEN** 创建一条工单后重启服务器
- **THEN** 之前创建的工单数据仍然可以从数据库中读取
