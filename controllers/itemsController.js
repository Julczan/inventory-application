const {
  getAllItemsDB,
  insertItem,
  getAllCategoriesDB,
  getItem,
  updateItemDB,
} = require("../db/queries");
const CustomNotFoundError = require("../errors/customNotFoundError");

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

exports.postItem = async (req, res) => {
  const { item, price } = req.body;
  await insertItem({ item, price });
  res.redirect("/items");
};

exports.itemUpdateGet = async (req, res) => {
  const categories = await getAllCategoriesDB();
  const item = await getItem(req.params.itemId);

  if (!item[0]) {
    throw new CustomNotFoundError("Item not found");
  }

  res.render("updateItem", { item: item[0] });
};

exports.itemUpdatePost = async (req, res) => {
  const { item } = req.body;
  const { itemId } = req.params;

  await updateItemDB(itemId, item);

  res.redirect("/items");
};
