//List the items that user bought
const { Router } = require("express");

const userRouter = Router();

userRouter.get("/", (req, res) => res.send("Items owned by user"));

module.exports = userRouter;
