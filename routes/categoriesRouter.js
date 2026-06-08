//List of All items that are contained in a given category
const { Router } = require("express");
const {
  getAllCategories,
  getAddCategory,
  postCategory,
  categoryUpdateGet,
  categoryUpdatePost,
} = require("../controllers/categoriesController");
const { getCategoryItems } = require("../controllers/itemsController");

const categoriesRouter = Router();

categoriesRouter.get("/", getAllCategories);

categoriesRouter.get("/add", getAddCategory);

categoriesRouter.post("/add", postCategory);

categoriesRouter.get("/:categoryId", getCategoryItems);

categoriesRouter.get("/:categoryId/update", categoryUpdateGet);

categoriesRouter.post("/:categoryId/update", categoryUpdatePost);

module.exports = categoriesRouter;
