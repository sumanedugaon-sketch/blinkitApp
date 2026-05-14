// // const db = require("../config/db");

// // const User = {

// //   register: (data, callback) => {
// //     db.query(
// //       "INSERT INTO users(name, email, password) VALUES (?, ?, ?)",
// //       [data.name, data.email, data.password],
// //       callback
// //     );
// //   },

// //   getAll: (callback) => {
// //     db.query("SELECT * FROM users", callback);
// //   }

// // };

// // module.exports = User;

// // const db = require("../config/db");

// // exports.findByEmail = (email, callback) => {
// //   const sql = "SELECT * FROM users WHERE email = ?";
// //   db.query(sql, [email], callback);
// // };


// const db = require("../config/db");

// const User = {

//   // ================= REGISTER =================
//   register: (data, callback) => {
//     const sql = `
//       INSERT INTO users (name, email, password, phone, address)
//       VALUES (?, ?, ?, ?, ?)
//     `;

//     db.query(
//       sql,
//       [
//         data.name,
//         data.email,
//         data.password,
//         data.phone,
//         data.address
//       ],
//       callback
//     );
//   },

//   // ================= LOGIN =================
//   findByEmail: (email, callback) => {
//     const sql = "SELECT * FROM users WHERE email = ?";
//     db.query(sql, [email], callback);
//   },

//   // 🔥 ================= ONLY TOKEN USER =================
//   findById: (id, callback) => {
//     const sql = `
//       SELECT id, name, email, phone, address
//       FROM users
//       WHERE id = ?
//     `;

//     db.query(sql, [id], callback);
//   },

//   // ❌ OPTIONAL (use mat karo production me)
//   getAll: (callback) => {
//     db.query("SELECT * FROM users", callback);
//   }

// };

// module.exports = User;


const db = require("../config/db");

const User = {

  // ================= REGISTER =================
  register: (data, callback) => {
    const sql = `
      INSERT INTO users (name, email, password, phone, address)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        data.name,
        data.email,
        data.password,
        data.phone,
        data.address
      ],
      callback
    );
  },

  // ================= LOGIN =================
  findByEmail: (email, callback) => {
    const sql = "SELECT * FROM users WHERE email = ?";
    db.query(sql, [email], callback);
  },

  // ================= GET PROFILE =================
  findById: (id, callback) => {
    const sql = `
      SELECT id, name, email, phone, address
      FROM users
      WHERE id = ?
    `;

    db.query(sql, [id], callback);
  },

  // 🔥 ================= UPDATE PROFILE =================
  updateById: (id, data, callback) => {
    const sql = `
      UPDATE users
      SET name = ?, phone = ?, address = ?
      WHERE id = ?
    `;

    db.query(
      sql,
      [
        data.name,
        data.phone,
        data.address,
        id
      ],
      callback
    );
  },

  // 🔥 ================= DELETE PROFILE =================
  deleteById: (id, callback) => {
    const sql = "DELETE FROM users WHERE id = ?";
    db.query(sql, [id], callback);
  },

  // ❌ OPTIONAL (use mat karo production me)
  getAll: (callback) => {
    db.query("SELECT * FROM users", callback);
  }

};

module.exports = User;