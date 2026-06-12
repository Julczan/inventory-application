//Get Item info
const { Router } = require("express");
const {
  getAllItems,
  getItemInfo,
  addItemGet,
  postItem,
  itemUpdateGet,
  itemUpdatePost,
  itemDelete,
} = require("../controllers/itemsController");

const itemRouter = Router();

itemRouter.get("/", getAllItems);

itemRouter.get("/add", addItemGet);

itemRouter.post("/add", postItem);

itemRouter.get("/:itemId", getItemInfo);

itemRouter.get("/:itemId/update", itemUpdateGet);

itemRouter.post("/:itemId/update", itemUpdatePost);

itemRouter.post("/:itemId/delete", itemDelete);

module.exports = itemRouter;
