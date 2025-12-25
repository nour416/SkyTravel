const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");
const QRCode = require("qrcode");

// créer réservation + QR code
router.post("/", async (req, res) => {
  try {
    const qr = await QRCode.toDataURL(`${req.body.flight_id}-${req.body.passenger_id}`);
    const reservation = {...req.body, qr_code: qr};
    Reservation.create(reservation, (err, id) => {
      if (err) return res.status(400).json({ message: err.message });
      res.json({ message: "Réservation créée ✅", id, qr_code: qr });
    });
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
});

// lister réservations
router.get("/", (req, res) => {
  Reservation.getAll((err, rows) => {
    if (err) return res.status(400).json({ message: err.message });
    res.json(rows);
  });
});

module.exports = router;
