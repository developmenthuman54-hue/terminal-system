const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db_name = path.join(__dirname, "terminal.db");
const db = new sqlite3.Database(db_name, (err) => {
    if (err) console.error(err.message);
    else console.log("✅ Database connected!");
});

// Create trips table if not exists
const sql_create = `CREATE TABLE IF NOT EXISTS trips (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    passenger TEXT,
    passport TEXT,
    driver TEXT,
    destination TEXT,
    type TEXT,
    fare TEXT,
    date TEXT
);`;

db.run(sql_create, (err) => {
    if (err) console.error(err.message);
});

module.exports = db;