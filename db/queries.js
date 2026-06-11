const pool = require("./pool");

async function getAllItemsDB() {
  const { rows } = await pool.query("SELECT * FROM items");
  return rows;
}

async function getItem(itemId) {
  const { rows } = await pool.query("SELECT * FROM items WHERE id = ($1)", [
    itemId,
  ]);
  return rows;
}

async function getAllCategoriesDB() {
  const { rows } = await pool.query("SELECT * FROM categories");
  return rows;
}

async function insertItem({ item, price }) {
  const { rows } = await pool.query(
    "INSERT INTO items (item, price) VALUES ($1, $2) RETURNING *",
    [item, price],
  );
  return rows;
}

async function assignItemToCategory(categoryId, itemId) {
  await pool.query(
    "INSERT INTO category_items (category_id, item_id) VALUES ($1, $2)",
    [categoryId, itemId],
  );
}

async function updateItemDB(id, { item, price }) {
  await pool.query(
    "UPDATE items SET (item, price) = ($1, $2) WHERE id = ($3)",
    [item, price, id],
  );
}

async function insertCategory({ category }) {
  await pool.query("INSERT INTO categories (category) VALUES ($1)", [category]);
}

async function getCategory(categoryId) {
  const { rows } = await pool.query(
    "SELECT * FROM categories WHERE id = ($1)",
    [categoryId],
  );
  return rows;
}

async function updateCategoryDB(id, category) {
  await pool.query("UPDATE categories SET category = ($1) WHERE id = ($2)", [
    category,
    id,
  ]);
}

module.exports = {
  insertItem,
  getAllItemsDB,
  getAllCategoriesDB,
  insertCategory,
  getCategory,
  getItem,
  updateCategoryDB,
  updateItemDB,
  assignItemToCategory,
};
