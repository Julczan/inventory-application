const { getAllCategoriesDB, insertCategory } = require("../db/queries");

exports.getAllCategories = async (req, res) => {
  const categories = await getAllCategoriesDB();
  res.render("categories", { categories: categories });
};

exports.getAddCategory = (req, res) => {
  res.render("addCategoryForm");
};

exports.postCategory = async (req, res) => {
  const { category } = req.body;
  await insertCategory({ category });
  res.redirect("/categories");
};

exports.categoryUpdateGet = (req, res) => {
  res.render("updateCategory");
};

exports.categoryUpdatePost = (req, res) => {
  res.send("Category updated");
};
