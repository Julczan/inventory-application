const {
  getAllItemsDB,
  insertItem,
  getAllCategoriesDB,
  getItem,
} = require("../db/queries");

exports.getAllItems = async (req, res) => {
  const items = await getAllItemsDB();
  const categories = await getAllCategoriesDB();
  res.render("itemsList", { items: items, categories: categories });
};

exports.getCategoryItems = async (req, res) => {
  const categories = await getAllCategoriesDB();

  res.render("categoryItems", { categories: categories });
};

exports.addItemGet = (req, res) => {
  res.render("addItemForm");
};

exports.getItemInfo = async (req, res) => {
  const categories = await getAllCategoriesDB();
  const item = await getItem(req.params.itemId);

  res.render("itemInfo", { item: item[0], categories: categories });
};

exports.postItem = async (req, res) => {
  const { item, price } = req.body;
  await insertItem({ item, price });
  res.redirect("/items");
};

exports.itemUpdateGet = (req, res) => {
  res.render("updateItem");
};

exports.itemUpdatePost = (req, res) => {
  res.send("Item updated");
};
