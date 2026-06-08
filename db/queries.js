const pool = require("./pool");

async function getAllItemsDB() {
  const { rows } = await pool.query("SELECT * FROM items");
  return rows;
}

async function insertItem({ item, price }) {
  await pool.query("INSERT INTO items (item, price) VALUES ($1, $2)", [
    item,
    price,
  ]);
}

module.exports = { insertItem, getAllItemsDB };
