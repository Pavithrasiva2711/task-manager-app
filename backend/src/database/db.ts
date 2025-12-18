import { Database } from 'better-sqlite3';
const betterSqlite3 = require('better-sqlite3');

// Create SQLite database (creates tasks.db file)
const db: Database = betterSqlite3('tasks.db');

// Create tasks table
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT CHECK(status IN ('pending', 'in_progress', 'completed')) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`);

// Insert sample data
const checkData = db.prepare('SELECT COUNT(*) as count FROM tasks').get();
if (checkData.count === 0) {
  const insert = db.prepare('INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)');
  insert.run('Learn Next.js', 'Complete the tutorial', 'in_progress');
  insert.run('Setup Database', 'Configure database connection', 'completed');
  insert.run('Build API', 'Create REST endpoints', 'pending');
}

export default db;