const categoryController = require("../controllers/categoryController");

var categoriesRouteMw = {};

categoriesRouteMw.get = (req, res) => {
  try {
    categoryController
      .getCategories(req, res)
      .then((categoriesTemp) => {
        var categories = [];
        categoriesTemp.forEach((category) => {
          categories.push(category.name);
        });
        res.status(200).json(categories);
      })
      .catch((err) => {
        console.error(err);
        res.status(500).json({ message: "Error retrieving categories" });
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = categoriesRouteMw;
