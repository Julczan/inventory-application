//List of All items that are contained in a given category
const { Router } = require("express");
const {
  getAllCategories,
  getAddCategory,
  postCategory,
  categoryUpdateGet,
  categoryUpdatePost,
  getCategoryItems,
  categoryDelete,
} = require("../controllers/categoriesController");

const categoriesRouter = Router();

categoriesRouter.get("/", getAllCategories);

categoriesRouter.get("/add", getAddCategory);

categoriesRouter.post("/add", postCategory);

categoriesRouter.get("/:categoryId", getCategoryItems);

categoriesRouter.get("/:categoryId/update", categoryUpdateGet);

categoriesRouter.post("/:categoryId/update", categoryUpdatePost);

categoriesRouter.post("/:categoryId/delete", categoryDelete);

module.exports = categoriesRouter;
