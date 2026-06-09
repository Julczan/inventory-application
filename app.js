const express = require("express");
const app = express();
const path = require("node:path");
const indexRouter = require("./routes/indexRouter");
const itemRouter = require("./routes/itemRouter");
const categoriesRouter = require("./routes/categoriesRouter");
const searchRouter = require("./routes/search");
const profileRouter = require("./routes/profile");
const assetsPath = path.join(__dirname, "public");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(assetsPath));
app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);
app.use("/items", itemRouter);
app.use("/categories", categoriesRouter);
app.use("/search", searchRouter);
app.use("/profile", profileRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
});

const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});
