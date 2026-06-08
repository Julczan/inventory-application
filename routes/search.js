//List the items that match the search text - category does not matter
const { Router } = require("express");

const searchRouter = Router();

searchRouter.get("/", (req, res) => res.send("Found items"));

module.exports = searchRouter;
