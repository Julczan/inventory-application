const {
  getAllCategoriesDB,
  insertCategory,
  getCategory,
  updateCategoryDB,
} = require("../db/queries");
const CustomNotFoundError = require("../errors/customNotFoundError");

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
  if (!category[0]) {
    throw new CustomNotFoundError("Category not found");
  }
  res.render("updateCategory", { category: category[0] });
};

exports.categoryUpdatePost = async (req, res) => {
  const { category } = req.body;
  const { categoryId } = req.params;

  await updateCategoryDB(categoryId, category);

  res.redirect("/categories");
};

exports.getCategoryItems = async (req, res) => {
  const categories = await getAllCategoriesDB();

  const category = await getCategory(req.params.categoryId);
  if (!category[0]) {
    throw new CustomNotFoundError("Category not found");
  }
  res.render("categoryItems", { categories: categories });
};
