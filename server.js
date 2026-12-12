const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();

app.use(cors());
app.use(express.json());

let users = {};

// Загружаем данные при старте
if (fs.existsSync('./db.json')) {
  users = JSON.parse(fs.readFileSync('./db.json'));
}

function saveDb() {
  fs.writeFileSync('./db.json', JSON.stringify(users, null, 2));
}

app.get('/api/balance/:id', (req, res) => {
  const id = req.params.id;
  if (!users[id]) users[id] = 0;
  res.json({ balance: users[id] });
});

app.post('/api/update', (req, res) => {
  const { targetId, amount } = req.body;
  if (!users[targetId]) users[targetId] = 0;
  users[targetId] += amount;
  saveDb();
  res.json({ success: true, newBalance: users[targetId] });
});

app.listen(process.env.PORT || 3000, () => console.log('Сервер запущен'));
