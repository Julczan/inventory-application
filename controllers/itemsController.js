const {
  getAllItemsDB,
  insertItem,
  getAllCategoriesDB,
} = require("../db/queries");

exports.getAllItems = async (req, res) => {
  const items = await getAllItemsDB();
  res.render("itemsList", { items: items });
};

exports.getCategoryItems = async (req, res) => {
  const categories = await getAllCategoriesDB();

  res.render("categoryItems", { categories: categories });
};

exports.addItemGet = (req, res) => {
  res.render("addItemForm");
};

exports.getItemInfo = (req, res) => {
  res.render("itemInfo");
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
