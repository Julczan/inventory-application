const pool = require("./pool");

async function getAllItemsDB() {
  const { rows } = await pool.query("SELECT * FROM items");
  return rows;
}

async function getAllCategoriesDB() {
  const { rows } = await pool.query("SELECT * FROM categories");
  return rows;
}

async function insertItem({ item, price }) {
  await pool.query("INSERT INTO items (item, price) VALUES ($1, $2)", [
    item,
    price,
  ]);
}

async function insertCategory({ category }) {
  await pool.query("INSERT INTO categories (category) VALUES ($1)", [category]);
}

module.exports = {
  insertItem,
  getAllItemsDB,
  getAllCategoriesDB,
  insertCategory,
};
