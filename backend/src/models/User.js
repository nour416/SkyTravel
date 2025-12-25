const db = require("../config/database");
const bcrypt = require("bcryptjs");

const User = {
  create: (user, callback) => {
    const hashed = bcrypt.hashSync(user.password, 10);
    const sql = "INSERT INTO users(username, password, role) VALUES (?,?,?)";
    db.run(sql, [user.username, hashed, user.role], function(err) {
      callback(err, this.lastID);
    });
  },

  findByUsername: (username, callback) => {
    db.get("SELECT * FROM users WHERE username = ?", [username], callback);
  }
};

module.exports = User;
