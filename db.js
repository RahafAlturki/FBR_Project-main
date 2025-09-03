// db.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// تأكيد وجود مجلد data
fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });

// فتح/إنشاء قاعدة البيانات
const db = new sqlite3.Database(path.join(__dirname, 'data', 'questions.db'));

// إنشاء جدول الأسئلة
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      correct_answer INTEGER NOT NULL CHECK (correct_answer IN (0,1))
    )
  `);
});

module.exports = db;
