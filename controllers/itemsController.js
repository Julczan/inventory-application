const {
  getAllItemsDB,
  insertItem,
  getAllCategoriesDB,
  getItem,
  updateItemDB,
  assignItemToCategory,
  getCategoriesforItem,
  getCategoriesForAllItems,
  deleteItemFromCategory,
  deleteItemFromDB,
} = require("../db/queries");
const CustomNotFoundError = require("../errors/customNotFoundError");

const { body, validationResult, matchedData } = require("express-validator");

const validateItem = [
  body("item")
    .isAlpha("en-US", { ignore: " " })
    .withMessage("Item name must only contain alphabet letters.")
    .isLength({ min: 1, max: 20 })
    .withMessage(`Item must be between 1 and 20 characters`),
  body("price").isNumeric().withMessage("Price must be a number"),
  body("category"),
];

exports.getAllItems = async (req, res) => {
  const categories = await getAllCategoriesDB();
  // const itemsCategories = await getCategoriesForAllItems();
  const items = await getAllItemsDB();

  res.render("itemsList", {
    items: items,
    categories: categories,
  });
};

exports.addItemGet = async (req, res) => {
  const categories = await getAllCategoriesDB();

  res.render("addItemForm", { categories: categories });
};

exports.getItemInfo = async (req, res) => {
  const categories = await getAllCategoriesDB();
  const item = await getItem(req.params.itemId);
  const itemCategories = await getCategoriesforItem(req.params.itemId);

  if (!item[0]) {
    throw new CustomNotFoundError("Item not found");
  }

  res.render("itemInfo", {
    item: item[0],
    categories: categories,
    itemCategories: itemCategories,
  });
};

exports.postItem = [
  validateItem,
  async (req, res) => {
    const errors = validationResult(req);
    const categories = await getAllCategoriesDB();
    if (!errors.isEmpty()) {
      return res.status(400).render("addItemForm", {
        errors: errors.array(),
        categories: categories,
      });
    }
    const { item, price, category } = matchedData(req);

    const insertedItem = await insertItem({ item, price });

    if (Array.isArray(category)) {
      category.forEach(async (categoryId) => {
        await assignItemToCategory(categoryId, insertedItem[0].id);
      });
    } else {
      await assignItemToCategory(category, insertedItem[0].id);
    }

    res.redirect("/items");
  },
];

exports.itemUpdateGet = async (req, res) => {
  const categories = await getAllCategoriesDB();
  const item = await getItem(req.params.itemId);
  const itemCategories = await getCategoriesforItem(req.params.itemId);

  if (!item[0]) {
    throw new CustomNotFoundError("Item not found");
  }

  res.render("updateItem", {
    item: item[0],
    categories: categories,
    itemCategories: itemCategories,
  });
};

exports.itemUpdatePost = [
  validateItem,
  async (req, res) => {
    const categories = await getAllCategoriesDB();
    const oldItem = await getItem(req.params.itemId);
    const oldItemCategories = await getCategoriesforItem(req.params.itemId);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("updateItem", {
        item: oldItem[0],
        itemCategories: oldItemCategories,
        categories: categories,
        errors: errors.array(),
      });
    }
    const { item, price, category } = matchedData(req);
    const { itemId } = req.params;

    await deleteItemFromCategory(itemId);
    const updatedItem = await updateItemDB(itemId, { item, price });

    if (Array.isArray(category)) {
      category.forEach(async (categoryId) => {
        await assignItemToCategory(categoryId, updatedItem[0].id);
      });
    } else {
      await assignItemToCategory(category, updatedItem[0].id);
    }

    res.redirect("/items");
  },
];

exports.itemDelete = async (req, res) => {
  await deleteItemFromDB(req.params.itemId);
  await deleteItemFromCategory(req.params.itemId);
  res.redirect("/items");
};
