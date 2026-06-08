//List the items that user bought
const { Router } = require("express");
const { getUserProfile } = require("../controllers/profileController");

const profileRouter = Router();

profileRouter.get("/", getUserProfile);

module.exports = profileRouter;
