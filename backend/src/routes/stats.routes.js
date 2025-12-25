const express = require("express");
const router = express.Router();
const db = require("../config/database");
const { verifyToken, authorizeRoles } = require("../middleware/auth");

// taux remplissage
router.get("/fill-rate", verifyToken, authorizeRoles("responsable_vols"), (req, res) => {
  const sql = `
    SELECT f.flight_number,
           COUNT(r.id) AS booked,
           (f.seats_economy + f.seats_business + f.seats_first) AS total,
           ROUND((COUNT(r.id) * 100.0 / (f.seats_economy + f.seats_business + f.seats_first)),2) AS fill_rate
    FROM flights f
    LEFT JOIN reservations r ON f.id = r.flight_id
    GROUP BY f.id
  `;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(400).json({ message: err.message });
    res.json(rows);
  });
});

// revenus
router.get("/revenues", verifyToken, authorizeRoles("responsable_vols"), (req, res) => {
  const sql = `
    SELECT f.flight_number,
           SUM(CASE WHEN r.seat_class='economy' THEN 100
                    WHEN r.seat_class='business' THEN 300
                    WHEN r.seat_class='first' THEN 500 ELSE 0 END) AS revenue
    FROM flights f
    LEFT JOIN reservations r ON f.id = r.flight_id
    GROUP BY f.id
  `;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(400).json({ message: err.message });
    res.json(rows);
  });
});

module.exports = router;
