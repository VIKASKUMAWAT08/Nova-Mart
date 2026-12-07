const express = require("express");

const {
    getCategories,
    addCategory,
    editCategory,
    removeCategory
} = require("../controllers/CategoryController");

const CategoryRouter = express.Router();

CategoryRouter.get("/", getCategories);
CategoryRouter.post("/create", addCategory);
CategoryRouter.put("/:id", editCategory);
CategoryRouter.delete("/:id", removeCategory);

module.exports = CategoryRouter;