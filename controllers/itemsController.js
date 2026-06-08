exports.getAllItems = (req, res) => {
  res.render("itemsList");
};

exports.getCategoryItems = (req, res) => {
  res.render("categoryItems");
};

exports.addItem = (req, res) => {
  res.render("addItemForm");
};

exports.getItemInfo = (req, res) => {
  res.render("itemInfo");
};
