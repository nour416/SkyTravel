const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("skytravel.db", (err) => {
  if (err) {
    console.error("Erreur connexion DB:", err.message);
  } else {
    console.log("Connecté à la base SQLite ✅");

    // Créer tables si elles n'existent pas
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT,
      role TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS flights (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      flight_number TEXT,
      departure TEXT,
      arrival TEXT,
      date TEXT,
      seats_economy INTEGER,
      seats_business INTEGER,
      seats_first INTEGER
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS passengers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      first_name TEXT,
      last_name TEXT,
      birth_date TEXT,
      passport_number TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      flight_id INTEGER,
      passenger_id INTEGER,
      seat_class TEXT,
      qr_code TEXT,
      boarded INTEGER DEFAULT 0
    )`);
  }
});

module.exports = db;
