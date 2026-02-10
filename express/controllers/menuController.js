const Menu = require("../models/menu");
var menuController = {};

menuController.getRestaurantMenus = async function (restId) {
  return await Menu.find({ restaurantId: restId, deleted: false });
};

menuController.save = async function (tempMenu) {
  tempMenu.deleted = false;
  const menu = new Menu(tempMenu);
  await menu.save();
  return menu;
};

menuController.remove = async function (menuId) {
  return await Menu.findOneAndUpdate(
    {_id: menuId, deleted: false},
    {
      $set: {
        deleted: true,
      },
    },
    { new: true }
  );
};

menuController.get = async function (menuId) {
  return await Menu.findOne({ _id: menuId, deleted: false });
};

menuController.update = async function (menu, menuId) {
  return await Menu.findOneAndUpdate(
    {_id: menuId, deleted: false},
    {
      $set: {
        name: menu.name,
      },
    },
    { new: true }
  );
};

module.exports = menuController;
