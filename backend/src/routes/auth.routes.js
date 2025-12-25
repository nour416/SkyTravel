const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const SECRET = "skytravel_secret_key";

// register
router.post("/register", (req, res) => {
  User.create(req.body, (err, id) => {
    if (err) return res.status(400).json({ message: err.message });
    res.json({ message: "Utilisateur créé ✅", id });
  });
});

// login
router.post("/login", (req, res) => {
  User.findByUsername(req.body.username, (err, user) => {
    if (err || !user) return res.status(400).json({ message: "Utilisateur non trouvé" });
    const match = bcrypt.compareSync(req.body.password, user.password);
    if (!match) return res.status(400).json({ message: "Mot de passe incorrect" });
    const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: "1h" });
    res.json({ token });
  });
});

module.exports = router;
