exports.getAllCategories = (req, res) => {
  res.render("categories");
};

exports.getAddCategory = (req, res) => {
  res.render("addCategoryForm");
};

exports.postCategory = (req, res) => {
  res.send("Category Posted");
};

exports.categoryUpdateGet = (req, res) => {
  res.render("updateCategory");
};

exports.categoryUpdatePost = (req, res) => {
  res.send("Category updated");
};
