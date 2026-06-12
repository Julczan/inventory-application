const { getAllCategoriesDB, getSearchItems } = require("../db/queries");

exports.getItemsSearch = async (req, res) => {
  const categories = await getAllCategoriesDB();
  const { searchItem } = req.query;

  const foundItems = await getSearchItems(searchItem);
  res.render("search", { categories: categories, foundItems: foundItems });
};
