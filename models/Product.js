const db = require("../config/db");

const Product = {

  getAll: (callback) => {
    db.query("SELECT * FROM products", callback);
  },

  getById: (id, callback) => {
    db.query(
      "SELECT * FROM products WHERE id=?",
      [id],
      callback
    );
  },

  create: (data, callback) => {
    db.query(
      "INSERT INTO products(name, price, category, image) VALUES (?, ?, ?, ?)",
      [data.name, data.price, data.category, data.image],
      callback
    );
  },

  update: (id, data, callback) => {
    db.query(
      "UPDATE products SET name=?, price=?, category=?, image=? WHERE id=?",
      [data.name, data.price, data.category, data.image, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query(
      "DELETE FROM products WHERE id=?",
      [id],
      callback
    );
  }

};

module.exports = Product;