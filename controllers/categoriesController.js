const {
  getAllCategoriesDB,
  insertCategory,
  getCategory,
} = require("../db/queries");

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

exports.categoryUpdateGet = async (req, res) => {
  const category = await getCategory(req.params.categoryId);
  res.render("updateCategory", { category: category[0] });
};

exports.categoryUpdatePost = async (req, res) => {
  const { category } = await getCategory(req.params.id);
  res.send("Category updated");
};

exports.getCategoryItems = async (req, res) => {
  const categories = await getAllCategoriesDB();

  res.render("categoryItems", { categories: categories });
};
