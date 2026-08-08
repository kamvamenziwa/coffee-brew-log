const Database = require("better-sqlite3");

const db = new Database("coffee-brews.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS brews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    coffee_name TEXT NOT NULL,
    method TEXT NOT NULL,
    rating INTEGER NOT NULL,
    notes TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;