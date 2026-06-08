//Get Item info
const { Router } = require("express");

const itemRouter = Router();

itemRouter.get("/", (req, res) => res.send("Get a list of all items"));

itemRouter.get("/add", (req, res) => res.send("Add Items form"));

itemRouter.get("/:itemId", (req, res) => res.send("Get the item info"));

module.exports = itemRouter;
