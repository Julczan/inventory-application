//List the items that match the search text - category does not matter
const { Router } = require("express");
const { getItemsSearch } = require("../controllers/searchController");

const searchRouter = Router();

searchRouter.get("/", getItemsSearch);

module.exports = searchRouter;
