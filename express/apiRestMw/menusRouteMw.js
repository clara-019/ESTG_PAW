const menuController = require("../controllers/menuController");
var menusRouteMw = {};

menusRouteMw.get = (req, res) => {
  try {
    const restaurantId = req.params.id;
    menuController
      .getRestaurantMenus(restaurantId)
      .then((menusTemp) => {
        if (!menusTemp) {
          return res.status(404).json({ message: "Menus not found" });
        }
        var menus = [];

        menusTemp.forEach((menu) => {
          var menuTemp = {
            _id: menu._id,
            name: menu.name,
          };
          menus.push(menuTemp);
        });
        res.json(menus);
      })
      .catch((err) => {
        console.error(err);
        res.status(500).json({ message: "Error retrieving menus" });
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = menusRouteMw;
