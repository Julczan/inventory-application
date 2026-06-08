//List of All items that are contained in a given category
const { Router } = require("express");

const categoriesRouter = Router();

categoriesRouter.get("/", (req, res) =>
  res.send("Get a list of all categories"),
);

categoriesRouter.get("/add", (req, res) => res.send("Add category form"));

categoriesRouter.get("/:categoryId", (req, res) =>
  res.send("All items in a given category"),
);

module.exports = categoriesRouter;
