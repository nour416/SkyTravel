const db = require("../config/database");

const Flight = {
  create: (flight, callback) => {
    const sql = `INSERT INTO flights(flight_number, departure, arrival, date, seats_economy, seats_business, seats_first)
                 VALUES (?,?,?,?,?,?,?)`;
    db.run(sql, [
      flight.flight_number,
      flight.departure,
      flight.arrival,
      flight.date,
      flight.seats_economy,
      flight.seats_business,
      flight.seats_first
    ], function(err) {
      callback(err, this.lastID);
    });
  },

  getAll: (callback) => {
    db.all("SELECT * FROM flights", [], callback);
  }
};

module.exports = Flight;
