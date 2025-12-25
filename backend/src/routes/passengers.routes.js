const express = require("express");
const router = express.Router();
const Passenger = require("../models/Passenger");

// créer passager
router.post("/", (req, res) => {
  Passenger.create(req.body, (err, id) => {
    if (err) return res.status(400).json({ message: err.message });
    res.json({ message: "Passager créé ✅", id });
  });
});

// lister passagers
router.get("/", (req, res) => {
  Passenger.getAll((err, rows) => {
    if (err) return res.status(400).json({ message: err.message });
    res.json(rows);
  });
});

module.exports = router;
