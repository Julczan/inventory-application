//List of All items that are contained in a given category
const { Router } = require("express");
const {
  getAllCategories,
  getAddCategory,
  postCategory,
} = require("../controllers/categoriesController");
const { getCategoryItems } = require("../controllers/itemsController");

const categoriesRouter = Router();

categoriesRouter.get("/", getAllCategories);

categoriesRouter.get("/add", getAddCategory);

categoriesRouter.post("/add", postCategory);

categoriesRouter.get("/:categoryId", getCategoryItems);

module.exports = categoriesRouter;
