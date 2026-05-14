const Product = require("../models/Product");

exports.getProducts = (req, res) => {

  Product.getAll((err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};

exports.getProduct = (req, res) => {

  Product.getById(req.params.id, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};

exports.createProduct = (req, res) => {

  Product.create(req.body, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Product Created"
    });

  });

};

exports.updateProduct = (req, res) => {

  Product.update(req.params.id, req.body, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Product Updated"
    });

  });

};

exports.deleteProduct = (req, res) => {

  Product.delete(req.params.id, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Product Deleted"
    });

  });

};