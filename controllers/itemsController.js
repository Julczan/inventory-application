const {
  getAllItemsDB,
  insertItem,
  getAllCategoriesDB,
  getItem,
  updateItemDB,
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
];

exports.getAllItems = async (req, res) => {
  const items = await getAllItemsDB();
  const categories = await getAllCategoriesDB();
  res.render("itemsList", { items: items, categories: categories });
};

exports.addItemGet = (req, res) => {
  res.render("addItemForm");
};

exports.getItemInfo = async (req, res) => {
  const categories = await getAllCategoriesDB();
  const item = await getItem(req.params.itemId);

  if (!item[0]) {
    throw new CustomNotFoundError("Item not found");
  }

  res.render("itemInfo", { item: item[0], categories: categories });
};

exports.postItem = [
  validateItem,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("addItemForm", {
        errors: errors.array(),
      });
    }
    const { item, price } = matchedData(req);
    await insertItem({ item, price });
    res.redirect("/items");
  },
];

exports.itemUpdateGet = async (req, res) => {
  const categories = await getAllCategoriesDB();
  const item = await getItem(req.params.itemId);

  if (!item[0]) {
    throw new CustomNotFoundError("Item not found");
  }

  res.render("updateItem", { item: item[0] });
};

exports.itemUpdatePost = [
  validateItem,
  async (req, res) => {
    const oldItem = await getItem(req.params.itemId);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("updateItem", {
        item: oldItem[0],
        errors: errors.array(),
      });
    }
    const { item, price } = matchedData(req);
    const { itemId } = req.params;

    await updateItemDB(itemId, { item, price });

    res.redirect("/items");
  },
];
