//Get Item info
const { Router } = require("express");
const {
  getAllItems,
  getItemInfo,
  addItem,
} = require("../controllers/itemsController");

const itemRouter = Router();

itemRouter.get("/", getAllItems);

itemRouter.get("/add", addItem);

itemRouter.get("/:itemId", getItemInfo);

module.exports = itemRouter;
