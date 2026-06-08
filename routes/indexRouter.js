//Search bar
//Sidebar with list of categories to choose from
//List of all items with the category/ies listed next to them
const { Router } = require("express");

const indexRouter = Router();

indexRouter.get("/", (req, res) => res.send("Get the home page"));

module.exports = indexRouter;
