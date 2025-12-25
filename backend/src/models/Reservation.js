const db = require("../config/database");

const Reservation = {
  create: (resv, callback) => {
    const sql = `INSERT INTO reservations(flight_id, passenger_id, seat_class, qr_code)
                 VALUES (?,?,?,?)`;
    db.run(sql, [
      resv.flight_id,
      resv.passenger_id,
      resv.seat_class,
      resv.qr_code
    ], function(err) {
      callback(err, this.lastID);
    });
  },

  getAll: (callback) => {
    db.all("SELECT * FROM reservations", [], callback);
  }
};

module.exports = Reservation;
