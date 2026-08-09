// SQL database layer.
// Uses SQLite (a real SQL database, file-based, zero setup) so the project runs
// anywhere without installing a separate database server. The schema and queries
// are plain SQL, so swapping to MySQL/Postgres later only means changing this file.

import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database(path.join(__dirname, 'portfolio.db'));

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export function insertMessage({ name, email, message }) {
  const stmt = db.prepare(
    'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)'
  );
  const info = stmt.run(name, email, message);
  return info.lastInsertRowid;
}

export function getAllMessages() {
  return db.prepare('SELECT * FROM messages ORDER BY created_at DESC').all();
}

export default db;
