const db = require("../config/database");

const Passenger = {
  create: (passenger, callback) => {
    const sql = `INSERT INTO passengers(first_name, last_name, birth_date, passport_number)
                 VALUES (?,?,?,?)`;
    db.run(sql, [
      passenger.first_name,
      passenger.last_name,
      passenger.birth_date,
      passenger.passport_number
    ], function(err) {
      callback(err, this.lastID);
    });
  },

  getAll: (callback) => {
    db.all("SELECT * FROM passengers", [], callback);
  }
};

module.exports = Passenger;
