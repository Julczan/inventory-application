//Get Item info
const { Router } = require("express");
const {
  getAllItems,
  getItemInfo,
  addItemGet,
  postItem,
} = require("../controllers/itemsController");

const itemRouter = Router();

itemRouter.get("/", getAllItems);

itemRouter.get("/add", addItemGet);

itemRouter.post("/add", postItem);

itemRouter.get("/:itemId", getItemInfo);

module.exports = itemRouter;
