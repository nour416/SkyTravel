const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");
const { verifyToken, authorizeRoles } = require("../middleware/auth");

// valider embarquement
router.post("/scan", verifyToken, authorizeRoles("agent_embarquement"), (req, res) => {
  const { reservation_id } = req.body;
  const sql = "UPDATE reservations SET boarded = 1 WHERE id = ?";
  Reservation.db.run(sql, [reservation_id], function(err) {
    if (err) return res.status(400).json({ message: err.message });
    res.json({ message: "Embarquement validé ✅" });
  });
});

module.exports = router;
