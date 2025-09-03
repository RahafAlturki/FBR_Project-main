// server.js
const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// جلب الأسئلة (لصفحة المستخدم)
app.get('/api/questions', (_req, res) => {
  db.all('SELECT id, text, correct_answer FROM questions ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'DB error' });
    res.json(rows);
  });
});

// إضافة سؤال (من صفحة الأدمن)
app.post('/api/questions', (req, res) => {
  const { text, correct_answer } = req.body;
  if (typeof text !== 'string' || !text.trim())
    return res.status(400).json({ error: 'Question text is required.' });
  if (correct_answer !== 0 && correct_answer !== 1)
    return res.status(400).json({ error: 'correct_answer must be 0 or 1.' });

  db.run(
    'INSERT INTO questions (text, correct_answer) VALUES (?, ?)',
    [text.trim(), correct_answer],
    function (err) {
      if (err) return res.status(500).json({ error: 'DB insert error' });
      res.status(201).json({ id: this.lastID, text: text.trim(), correct_answer });
    }
  );
});

// الصفحة الافتراضية → واجهة المستخدم
app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'user', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
