import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'sentineltrade.sqlite');
const db = new Database(dbPath);

// Create users table if not exists
// username: string, password: string (hashed), balance: number
// trades: id, username, action, stock, quantity, price, timestamp

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  username TEXT PRIMARY KEY,
  password TEXT NOT NULL,
  balance INTEGER NOT NULL DEFAULT 100000
);

CREATE TABLE IF NOT EXISTS trades (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  action TEXT NOT NULL,
  stock TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  price INTEGER NOT NULL,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);
`);

export default db;
