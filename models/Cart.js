const db = require("../config/db");

const Cart = {

  getCart: (callback) => {
    db.query("SELECT * FROM cart", callback);
  },

  addToCart: (data, callback) => {
    db.query(
      "INSERT INTO cart(product_id, quantity) VALUES (?, ?)",
      [data.product_id, data.quantity],
      callback
    );
  }

};

module.exports = Cart;