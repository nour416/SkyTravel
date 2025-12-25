const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

// routes
const authRoutes = require("./routes/auth.routes");
const flightsRoutes = require("./routes/flights.routes");
const passengersRoutes = require("./routes/passengers.routes");
const reservationsRoutes = require("./routes/reservations.routes");
const boardingRoutes = require("./routes/boarding.routes");
const statsRoutes = require("./routes/stats.routes");

app.use("/api/auth", authRoutes);
app.use("/api/flights", flightsRoutes);
app.use("/api/passengers", passengersRoutes);
app.use("/api/reservations", reservationsRoutes);
app.use("/api/boarding", boardingRoutes);
app.use("/api/stats", statsRoutes);

// test route
app.get("/", (req, res) => {
  res.json({ message: "SkyTravel backend is running 🚀" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
