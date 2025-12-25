const express = require("express");
const router = express.Router();
const Flight = require("../models/Flight");

// créer vol
router.post("/", (req, res) => {
  Flight.create(req.body, (err, id) => {
    if (err) return res.status(400).json({ message: err.message });
    res.json({ message: "Vol créé ✅", id });
  });
});

// lister vols
router.get("/", (req, res) => {
  Flight.getAll((err, rows) => {
    if (err) return res.status(400).json({ message: err.message });
    res.json(rows);
  });
});

module.exports = router;
