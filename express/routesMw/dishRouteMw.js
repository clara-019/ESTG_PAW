const fs = require("fs");
const path = require("path");
const dishController = require("../controllers/dishController");
const removeController = require("../controllers/removeController");
const categorController = require("../controllers/categoryController");
var dishRouteMw = {};

dishRouteMw.create = async function (req, res) {
  const categories = await categorController.getCategories();
  console.log(categories);
  res.render("../views/Dish/createDish", {
    restId: req.params.restId,
    menuId: req.params.menuId,
    title: "Create Dish",
    categories,
  });
};

dishRouteMw.save = async function (req, res) {
  try {
    req.body.restaurantId = req.params.restId;
    req.body.menuId = req.params.menuId;
    req.body.image = req.file.filename;
    const dish = await dishController.save(req.body);

    res.redirect(
      "/restaurant/" +
        req.params.restId +
        "/menu/" +
        req.params.menuId +
        "/dish/" +
        dish._id
    );
  } catch (err) {
    console.log(err);
    res.status(400).render("../views/error", { message: err });
  }
};

dishRouteMw.remove = async function (req, res) {
  try {
    const imageName = (await dishController.get(req.params.dishId)).image;
    await removeController.removeDish(req.params.dishId);
    const imagePath = path.join("./public/dishImages", imageName);
    const deletedImagePath = path.join("./public/deletedDishImages", imageName);
    fs.rename(imagePath, deletedImagePath, (err) => {
      if (err) {
        console.error("Error deleting the image:", err);
      }
    });

    console.log("Dish deleted!");
    res.redirect(
      "/restaurant/" + req.params.restId + "/menu/" + req.params.menuId
    );
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

dishRouteMw.edit = async function (req, res) {
  try {
    const dish = await dishController.get(req.params.dishId);
    const categories = await categorController.getCategories();
    res.render("../views/Dish/editDish", {
      dish,
      categories,
      title: "Edit Dish",
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

dishRouteMw.update = async function (req, res) {
  try {
    const imageName = (await dishController.get(req.params.dishId)).image;
    if (typeof req.file !== "undefined") {
      req.body.image = req.file.filename;
    }
    await dishController.update(req.body, req.params.dishId);

    if (typeof req.file !== "undefined") {
      const imagePath = path.join("./public/dishImages", imageName);
      const deletedImagePath = path.join(
        "./public/deletedDishImages",
        imageName
      );
      fs.rename(imagePath, deletedImagePath, (err) => {
        if (err) {
          console.error("Error deleting the image:", err);
        }
      });
    }

    res.redirect(
      "/restaurant/" +
        req.params.restId +
        "/menu/" +
        req.params.menuId +
        "/dish/" +
        req.params.dishId
    );
  } catch (err) {
    console.log(err);
    res.status(400).render("../views/error", { message: err });
  }
};

dishRouteMw.view = async function (req, res) {
  try {
    let dish = await dishController.get(req.params.dishId);
    res.render("../views/Dish/dish", { dish, title: "Dish" });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

module.exports = dishRouteMw;
