//Search bar
//Sidebar with list of categories to choose from
//List of all items with the category/ies listed next to them
const { Router } = require("express");
const { getHomePage } = require("../controllers/homeController");

const indexRouter = Router();

indexRouter.get("/", getHomePage);

module.exports = indexRouter;
