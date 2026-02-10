const restaurantController = require("../controllers/restaurantController");
const menuController = require("../controllers/menuController");
const userController = require("../controllers/userController");
const orderController = require("../controllers/orderController");
const removeController = require("../controllers/removeController");

var restaurantRouteMw = {};

restaurantRouteMw.view = async function (req, res) {
  try {
    let restaurant = await restaurantController.get(req.params.restId);
    let menus = await menuController.getRestaurantMenus(restaurant._id);
    let workers = await userController.getRestWorkers(restaurant._id);

    let allOrders = await orderController.getRestOrders(restaurant._id);

    const ordersByDate = {};
    const dishCount = {};

    allOrders.forEach((order) => {
      if (order.date && !isNaN(new Date(order.date))) {
        const date = new Date(order.date).toISOString().slice(0, 10);
        ordersByDate[date] = (ordersByDate[date] || 0) + 1;
      }
      if (order.dishes && Array.isArray(order.dishes)) {
        order.dishes.forEach((dish) => {
          dishCount[dish.name] = (dishCount[dish.name] || 0) + dish.quantity;
        });
      }
    });

    let orders = allOrders;

    res.render("../views/Restaurant/restaurant", {
      restaurant,
      menus,
      workers,
      orders,
      ordersByDate,
      dishCount,
      title: `${restaurant.name} - Information`,
      isWorker: false,
      isRestaurant: true,
      homePath: "/adminRestaurant",
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

restaurantRouteMw.createRes = function (req, res) {
  res.render("Restaurant/createRes", { title: "Create Restaurant" });
};

restaurantRouteMw.saveRes = async function (req, res) {
  try {
    req.body.adminId = req.user.id;
    req.body.validated = false;
    const restaurant = await restaurantController.save(req.body);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.status(400).render("../views/error", { message: err });
  }
};

restaurantRouteMw.removeRes = async function (req, res) {
  try {
    await removeController.removeRestaurant(req.params.restId);
    res.redirect("/adminRestaurant");
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

restaurantRouteMw.editRes = async function (req, res) {
  try {
    const restaurant = await restaurantController.get(req.params.restId);
    res.render("../views/Restaurant/editRes", {
      restaurant,
      title: "Edit Restaurant",
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

restaurantRouteMw.updateRes = async function (req, res) {
  try {
    await restaurantController.update(req.body, req.params.restId);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.status(400).render("../views/error", { message: err });
  }
};

module.exports = restaurantRouteMw;
