const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());            // <-- CORS enabled
app.use(bodyParser.json());

// Database
const db = new sqlite3.Database(path.join(__dirname, 'database', 'terminal.db'));

// Create table if not exists
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS trips (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    passenger TEXT,
    passport TEXT,
    driver TEXT,
    destination TEXT,
    type TEXT,
    fare TEXT,
    date TEXT
  )`);
});

// Add Trip
app.post('/addTrip', (req, res) => {
  const { passenger, passport, driver, destination, type, fare, date } = req.body;
  if (!passenger || !passport || !driver || !destination || !type || !fare || !date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const stmt = db.prepare(`INSERT INTO trips 
    (passenger, passport, driver, destination, type, fare, date) 
    VALUES (?, ?, ?, ?, ?, ?, ?)`);
  stmt.run(passenger, passport, driver, destination, type, fare, date, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
  stmt.finalize();
});

// Get all trips
app.get('/trips', (req, res) => {
  db.all(`SELECT * FROM trips`, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));