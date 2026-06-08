exports.getAllCategories = (req, res) => {
  res.render("categories");
};

exports.getAddCategory = (req, res) => {
  res.render("addCategoryForm");
};

exports.postCategory = (req, res) => {
  res.send("Category Posted");
};
