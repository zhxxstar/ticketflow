const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const initSQL = require('sql.js');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const DB_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DB_DIR, 'ticketflow.db');
let db;

function now() {
  return new Date().toISOString();
}

async function initDatabase() {
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });

  const SQL = await initSQL();

  if (fs.existsSync(DB_PATH)) {
    const buf = fs.readFileSync(DB_PATH);
    db = new SQL.Database(buf);
  } else {
    db = new SQL.Database();
    db.run(`CREATE TABLE tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      priority TEXT DEFAULT 'medium',
      submitter TEXT DEFAULT '',
      status TEXT DEFAULT 'pending',
      assignee TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      completed_at TEXT DEFAULT ''
    )`);
    saveDatabase();
  }
}

function saveDatabase() {
  const data = db.export();
  const buf = Buffer.from(data);
  fs.writeFileSync(DB_PATH, buf);
}

function getLastInsertId() {
  return Number(db.exec('SELECT last_insert_rowid()')[0].values[0][0]);
}

function queryAll(sql, params) {
  const result = db.exec(sql, params || []);
  if (result.length === 0) return [];
  const columns = result[0].columns;
  return result[0].values.map(row => {
    const obj = {};
    columns.forEach((col, i) => obj[col] = row[i]);
    return obj;
  });
}

function queryOne(sql, params) {
  const rows = queryAll(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

// ========== API 路由 ==========

app.post('/api/tickets', (req, res) => {
  const { title, description, priority } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: '标题不能为空' });
  }
  const time = now();
  db.run(
    'INSERT INTO tickets (title, description, priority, submitter, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [title.trim(), (description || '').trim(), priority || 'medium', '提交者', 'pending', time, time]
  );
  const id = getLastInsertId();
  saveDatabase();
  res.status(201).json({ id, message: '工单创建成功' });
});

app.get('/api/tickets', (req, res) => {
  const status = req.query.status;
  let rows;
  if (status) {
    rows = queryAll('SELECT * FROM tickets WHERE status = ? ORDER BY created_at DESC', [status]);
  } else {
    rows = queryAll('SELECT * FROM tickets ORDER BY created_at DESC');
  }
  res.json(rows);
});

app.patch('/api/tickets/:id/dispatch', (req, res) => {
  const { assignee } = req.body;
  if (!assignee || !assignee.trim()) {
    return res.status(400).json({ error: '处理人不能为空' });
  }
  const ticket = queryOne('SELECT * FROM tickets WHERE id = ?', [Number(req.params.id)]);
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  if (ticket.status !== 'pending') {
    return res.status(400).json({ error: '只能调度待调度状态的工单' });
  }
  db.run("UPDATE tickets SET status = 'dispatched', assignee = ?, updated_at = ? WHERE id = ?",
    [assignee.trim(), now(), Number(req.params.id)]);
  saveDatabase();
  res.json({ message: '指派成功' });
});

app.patch('/api/tickets/:id/start', (req, res) => {
  const ticket = queryOne('SELECT * FROM tickets WHERE id = ?', [Number(req.params.id)]);
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  if (ticket.status !== 'dispatched') {
    return res.status(400).json({ error: '只能开始处理已调度状态的工单' });
  }
  db.run("UPDATE tickets SET status = 'doing', updated_at = ? WHERE id = ?", [now(), Number(req.params.id)]);
  saveDatabase();
  res.json({ message: '已开始处理' });
});

app.patch('/api/tickets/:id/complete', (req, res) => {
  const ticket = queryOne('SELECT * FROM tickets WHERE id = ?', [Number(req.params.id)]);
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  if (ticket.status !== 'doing') {
    return res.status(400).json({ error: '只能完成处理中状态的工单' });
  }
  const time = now();
  db.run("UPDATE tickets SET status = 'done', completed_at = ?, updated_at = ? WHERE id = ?",
    [time, time, Number(req.params.id)]);
  saveDatabase();
  res.json({ message: '已标记完成' });
});

// ========== 启动 ==========

app.listen(3000, async () => {
  await initDatabase();
  console.log('TicketFlow 服务已启动: http://localhost:3000');
});
