const express = require("express");

const { getProducts, addProduct, editProduct, removeProduct } = require("../controllers/ProductController");

const ProductRouter = express.Router();

ProductRouter.get("/", getProducts);
ProductRouter.post("/create", addProduct);
ProductRouter.put("/:id", editProduct);
ProductRouter.delete("/:id", removeProduct);

module.exports = ProductRouter;