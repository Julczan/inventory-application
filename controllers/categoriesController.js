const {
  getAllCategoriesDB,
  insertCategory,
  getCategory,
  updateCategoryDB,
  getAllItemsForCategory,
  deleteCategoryFromDB,
  deleteCategoryFromItem,
} = require("../db/queries");
const CustomNotFoundError = require("../errors/customNotFoundError");

const { body, validationResult, matchedData } = require("express-validator");

const validateCategory = [
  body("category")
    .isAlpha("en-US", { ignore: " " })
    .withMessage("Category name must only contain alphabet letters.")
    .isLength({ min: 1, max: 20 })
    .withMessage(`Category name must be between 1 and 20 characters`),
];

exports.getAllCategories = async (req, res) => {
  const categories = await getAllCategoriesDB();
  res.render("categories", { categories: categories });
};

exports.getAddCategory = async (req, res) => {
  const categories = await getAllCategoriesDB();
  res.render("addCategoryForm", { categories: categories });
};

exports.postCategory = [
  validateCategory,
  async (req, res) => {
    const errors = validationResult(req);
    const categories = await getAllCategoriesDB();
    if (!errors.isEmpty()) {
      return res.status(400).render("addCategoryForm", {
        errors: errors.array(),
        categories: categories,
      });
    }
    const { category } = matchedData(req);
    await insertCategory({ category });
    res.redirect("/categories");
  },
];

exports.categoryUpdateGet = async (req, res) => {
  const category = await getCategory(req.params.categoryId);
  const categories = await getAllCategoriesDB();
  if (!category[0]) {
    throw new CustomNotFoundError("Category not found");
  }
  res.render("updateCategory", {
    category: category[0],
    categories: categories,
  });
};

exports.categoryUpdatePost = [
  validateCategory,
  async (req, res) => {
    const oldCategory = await getCategory(req.params.categoryId);
    const errors = validationResult(req);
    const categories = await getAllCategoriesDB();
    if (!errors.isEmpty()) {
      return res.status(400).render("updateCategory", {
        category: oldCategory[0],
        categories: categories,
        errors: errors.array(),
      });
    }
    const { category } = matchedData(req);
    const { categoryId } = req.params;

    await updateCategoryDB(categoryId, category);

    res.redirect("/categories");
  },
];

exports.getCategoryItems = async (req, res) => {
  const categories = await getAllCategoriesDB();
  const category = await getCategory(req.params.categoryId);
  const categoryItems = await getAllItemsForCategory(req.params.categoryId);

  if (!category[0]) {
    throw new CustomNotFoundError("Category not found");
  }
  res.render("categoryItems", {
    categories: categories,
    categoryItems: categoryItems,
    category: category[0],
  });
};

exports.categoryDelete = async (req, res) => {
  await deleteCategoryFromDB(req.params.categoryId);
  await deleteCategoryFromItem(req.params.categoryId);
  res.redirect("/categories");
};
