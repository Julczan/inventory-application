exports.getAllItems = (req, res) => {
  res.render("itemsList");
};

exports.getCategoryItems = (req, res) => {
  res.render("categoryItems");
};

exports.addItemGet = (req, res) => {
  res.render("addItemForm");
};

exports.getItemInfo = (req, res) => {
  res.render("itemInfo");
};

exports.postItem = (req, res) => {
  res.send("Item posted.");
};

exports.itemUpdateGet = (req, res) => {
  res.render("updateItem");
};

exports.itemUpdatePost = (req, res) => {
  res.send("Item updated");
};
