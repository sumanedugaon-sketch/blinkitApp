const Cart = require("../models/Cart");

exports.getCart = (req, res) => {

  Cart.getCart((err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};

exports.addCart = (req, res) => {

  Cart.addToCart(req.body, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Added To Cart"
    });

  });

};