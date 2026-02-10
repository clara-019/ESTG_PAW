const menuController = require("../controllers/menuController");
const dishController = require("../controllers/dishController");
const removeController = require("../controllers/removeController");

var menuRouteMw = {};

menuRouteMw.create = function (req, res) {
  res.render("../views/Menu/createMenu", {
    id: req.params.restId,
    title: "Create Menu",
  });
};
menuRouteMw.save = async function (req, res) {
  try {
    req.body.restaurantId = req.params.restId;
    const menu = await menuController.save(req.body);
    res.redirect("/restaurant/" + req.params.restId + "/menu/" + menu._id);
  } catch (err) {
    console.log(err);
    res.status(400).render("../views/error", { message: err });
  }
};

menuRouteMw.remove = async function (req, res) {
  try {
    await removeController.removeMenu(req.params.menuId);
    res.redirect("/restaurant/" + req.params.restId);
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

menuRouteMw.edit = async function (req, res) {
  try {
    const menu = await menuController.get(req.params.menuId);
    res.render("../views/Menu/editMenu", { menu, title: "Edit Menu" });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

menuRouteMw.update = async function (req, res) {
  try {
    await menuController.update(req.body, req.params.menuId);
    res.redirect("/restaurant/" + req.params.restId + "/menu/" + req.params.menuId);
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

menuRouteMw.view = async function (req, res) {
  try {
    let menu = await menuController.get(req.params.menuId);
    let dishes = await dishController.getMenuDishes(menu._id);
    res.render("../views/Menu/menu", {
      menu,
      dishes,
      title: `${menu.name} - Menu`,
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

module.exports = menuRouteMw;
