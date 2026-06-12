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
  const { rows } = await pool.query(
    "UPDATE items SET (item, price) = ($1, $2) WHERE id = ($3) RETURNING *",
    [item, price, id],
  );
  return rows;
}

async function deleteItemFromCategory(itemId) {
  await pool.query("DELETE FROM category_items WHERE item_id = ($1)", [itemId]);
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

async function getCategoriesForAllItems() {
  const { rows } = await pool.query(
    "SELECT category, item, price FROM categories INNER JOIN category_items ON category_id = categories.id RIGHT JOIN items ON item_id = items.id;",
  );
  return rows;
}

async function getCategoriesforItem(itemId) {
  const { rows } = await pool.query(
    "SELECT category, item FROM categories INNER JOIN category_items ON category_id = categories.id INNER JOIN items ON item_id = items.id WHERE items.id = ($1);",
    [itemId],
  );
  return rows;
}

async function getAllItemsForCategory(categoryId) {
  const { rows } = await pool.query(
    "SELECT category, item, price, item_id AS id FROM categories INNER JOIN category_items ON category_id = categories.id INNER JOIN items ON item_id = items.id WHERE categories.id = ($1);",
    [categoryId],
  );
  console.log(rows);

  return rows;
}

async function deleteItemFromDB(itemId) {
  await pool.query("DELETE FROM items WHERE id = ($1)", [itemId]);
}

async function deleteCategoryFromDB(categoryId) {
  await pool.query("DELETE FROM categories WHERE id = ($1)", [categoryId]);
}

async function deleteCategoryFromItem(categoryId) {
  await pool.query("DELETE FROM category_items WHERE category_id = ($1)", [
    categoryId,
  ]);
}

async function getSearchItems(substing) {
  const { rows } = await pool.query(
    "SELECT * FROM items WHERE item ILIKE ($1)",
    [`${substing}%`],
  );
  return rows;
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
  getCategoriesforItem,
  getAllItemsForCategory,
  getCategoriesForAllItems,
  deleteItemFromCategory,
  deleteItemFromDB,
  deleteCategoryFromDB,
  deleteCategoryFromItem,
  getSearchItems,
};
