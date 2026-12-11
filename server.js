const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const app = express();
app.use(cors());
app.use(express.json());
const db = new sqlite3.Database('./game.db');
db.run('CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, balance INTEGER DEFAULT 0)');
app.get('/api/balance/:id', (req, res) => {
  db.get('SELECT balance FROM users WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) {
      db.run('INSERT INTO users (id, balance) VALUES (?, 0)', [req.params.id]);
      return res.json({ balance: 0 });
    }
    res.json({ balance: row.balance });
  });
});
app.post('/api/update', (req, res) => {
  const { targetId, amount } = req.body;
  db.get('SELECT balance FROM users WHERE id = ?', [targetId], (err, row) => {
    let newBalance = row ? row.balance + amount : amount;
    db.run('INSERT OR REPLACE INTO users (id, balance) VALUES (?, ?)', [targetId, newBalance]);
    res.json({ success: true, newBalance });
  });
});
app.listen(process.env.PORT || 3000, () => console.log('Сервер запущен'));
