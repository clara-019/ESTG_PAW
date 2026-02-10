const jwt = require("jsonwebtoken");
const config = require("../jwt_secret/config");
const userController = require("./userController");
const restaurantController = require("./restaurantController");
const dishController = require("./dishController");
const orderController = require("./orderController");

var routeAutorizationController = {};

routeAutorizationController.apiVerifyToken = async function (req, res, next) {
  const token = req.headers["token"];
  if (!token) {
    return res.status(403).json({ message: "No provided token" });
  }

  try {
    const decoded = jwt.verify(token, config.secret);
    const user = await userController.getUser(decoded.id);

    if (!user) {
      return res.status(401).message({ message: "User not found" });
    }
    user.password = undefined;
    req.user = user;

    if (user.type === "client") {
      return next();
    }

    return res.status(403).json({
      message: "Access Denied: Unauthorized User Type",
    });
  } catch (err) {
    console.log(err);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

routeAutorizationController.verifyTokenAndRole = async (req, res, next) => {
  const token = req.cookies.jwt;
  if (!token) {
    return res
      .status(401)
      .render("../views/error", { message: "Error, the token has not given" });
  }

  try {
    const decoded = jwt.verify(token, config.secret);
    const user = await userController.getUser(decoded.id);

    if (!user) {
      return res
        .status(401)
        .render("../views/error", { message: "User not found" });
    }
    user.password = undefined;
    req.user = user;

    if (
      user.type === "admin" ||
      user.type === "adminRestaurant" ||
      user.type === "worker"
    ) {
      return next();
    }

    return res.status(403).render("../views/error", {
      message: "Access Denied: Unauthorized User Type",
    });
  } catch (err) {
    console.log(err);
    return res
      .status(403)
      .render("../views/error", { message: "Invalid or expired token" });
  }
};

routeAutorizationController.isAdmin = (req, res, next) => {
  if (req.user.type === "admin") {
    return next();
  }
  return res.status(403).render("../views/error", {
    message: "Access restricted to administrators",
  });
};

routeAutorizationController.isRestaurantAdmin = (req, res, next) => {
  if (req.user.type === "adminRestaurant") {
    return next();
  }
  return res.status(403).render("../views/error", {
    message: "Access restricted to restaurants administrators",
  });
};

routeAutorizationController.isWorker = (req, res, next) => {
  if (req.user.type === "worker") {
    return next();
  }
  return res
    .status(403)
    .render("../views/error", { message: "Acess restricted to workers" });
};

routeAutorizationController.isAdminOfUser = async (req, res, next) => {
  try {
    const user = await userController.getUser(req.params.userId);
    if (
      (req.user.type === "admin" && user.type === "adminRestaurant") ||
      (req.user.type === "adminRestaurant" &&
        (
          await restaurantController.get(user.restaurantId)
        ).adminId.toString() === req.user._id.toString())
    ) {
      return next();
    }
    return res
      .status(403)
      .render("../views/error", { message: "Cannot operate on this user" });
  } catch (err) {
    console.log(err);
    return res
      .status(404)
      .render("../views/error", { message: "User not found!" });
  }
};

routeAutorizationController.isAdminOfUserOrUser = async (req, res, next) => {
  try {
    const user = await userController.getUser(req.params.userId);
    if (
      (req.user.type === "admin" && user.type === "adminRestaurant") ||
      user._id.toString() === req.user._id.toString() ||
      (req.user.type === "adminRestaurant" &&
        (
          await restaurantController.get(user.restaurantId)
        ).adminId.toString() === req.user._id.toString())
    ) {
      return next();
    }

    return res
      .status(403)
      .render("../views/error", { message: "Cannot operate on this user" });
  } catch (err) {
    console.log(err);
    return res
      .status(404)
      .render("../views/error", { message: "User not found!" });
  }
};

routeAutorizationController.isRestaurantAdminOfRest = async (
  req,
  res,
  next
) => {
  try {
    const restaurantId = req.params.restId;
    const user = req.user;

    if (user.type !== "adminRestaurant") {
      return res.status(403).render("../views/error", {
        message: "Acess Denied, only admin restaurants can access",
      });
    }

    const restaurant = await restaurantController.get(restaurantId);

    if (restaurant.adminId.toString() !== user._id.toString()) {
      return res
        .status(403)
        .render("../views/error", { message: "Access Denied" });
    }

    return next();
  } catch (err) {
    console.log(err);
    return res
      .status(404)
      .render("../views/error", { message: "Restaurant not found!" });
  }
};

routeAutorizationController.canAddDishToMenu = async (req, res, next) => {
  try {
    const menuId = req.params.menuId;
    const dishes = await dishController.getMenuDishes(menuId);
    if (dishes.length >= 10) {
      return res.status(403).render("../views/error", {
        message: "Cannot add another dish to menu",
      });
    }
    return next();
  } catch (err) {
    console.log(err);
    return res
      .status(404)
      .render("../views/error", { message: "Menu not found!" });
  }
};

routeAutorizationController.isAdminOrWorkerOfRest = async (req, res, next) => {
  try {
    const restaurantId = req.params.restId;
    const user = req.user;
    const userId = user._id.toString();

    const restaurant = await restaurantController.get(restaurantId);

    if (
      user.type === "adminRestaurant" &&
      restaurant.adminId.toString() === userId
    ) {
      return next();
    } else if (
      user.type === "worker" &&
      user.restaurantId.toString() === restaurantId
    ) {
      return next();
    }

    return res
      .status(403)
      .render("../views/error", { message: "Access Denied!" });
  } catch (err) {
    if (!restaurant) {
      return res
        .status(404)
        .render("../views/error", { message: "Restaurant not found" });
    }
  }
};

routeAutorizationController.orderIsDelivered = async (req, res, next) => {
  try {
    const order = await orderController.get(req.params.orderId);
    if (order.delivered) {
      return res
        .status(403)
        .render("../views/error", { message: "Order is delivered!" });
    }
    return next();
  } catch (err) {
    console.log(err);
    return res
      .status(404)
      .render("../views/error", { message: "Order not found!" });
  }
};

routeAutorizationController.orderIsNotDelivered = async (req, res, next) => {
  try {
    const order = await orderController.get(req.params.orderId);
    if (!order.delivered) {
      return res
        .status(403)
        .render("../views/error", { message: "Order is delivered!" });
    }
    return next();
  } catch (err) {
    console.log(err);
    return res
      .status(404)
      .render("../views/error", { message: "Order not found!" });
  }
};

routeAutorizationController.restaurantIsValidated = async (req, res, next) => {
  try {
    const restaurant = await restaurantController.get(req.params.restId);
    if (!restaurant.validated) {
      return res
        .status(403)
        .render("../views/error", { message: "Restaurant is not validated!" });
    }
    return next();
  } catch (err) {
    console.log(err);
    return res
      .status(404)
      .render("../views/error", { message: "Restaurant not found!" });
  }
};

routeAutorizationController.canRemoveUser = async (req, res, next) => {
  if (req.user.type === "worker") {
    const orders = await orderController.getUserOrders(req.params.userId);
    if (Array.isArray(orders)) {
      if (orders.some((order) => !order.delivered)) {
        return res.status(403).render("../views/error", {
          message: "Cannot remove user until orders are delivered",
        });
      }
    }
    return next();
  } else {
    const restaurants = await restaurantController.getAdminsRes(
      req.params.userId
    );
    if (Array.isArray(restaurants)) {
      for (const restaurant of restaurants) {
        const orders = await orderController.getRestOrders(restaurant._id);
        if (Array.isArray(orders)) {
          if (orders.some((order) => !order.delivered)) {
            return res.status(403).render("../views/error", {
              message: "Cannot remove admin until orders are delivered",
            });
          }
        }
      }
    }
    return next();
  }
};

routeAutorizationController.canRemoveRestaurant = async (req, res, next) => {
  let orders = await orderController.getRestOrders(req.params.restId);
  console.log(orders);
  if (Array.isArray(orders)) {
    if (orders.some((order) => !order.delivered)) {
      return res.status(403).render("../views/error", {
        message: "Cannot remove restaurant until orders are delivered",
      });
    }
  }
  return next();
};

routeAutorizationController.canRemoveMenu = async (req, res, next) => {
  const dishes = await dishController.getMenuDishes(req.params.menuId);
  if (Array.isArray(dishes)) {
    for (const dish of dishes) {
      const orders = await orderController.getDishOrders(dish._id);
      if (Array.isArray(orders)) {
        if (orders.some((order) => !order.delivered)) {
          return res.status(403).render("../views/error", {
            message: "Cannot remove menu until orders are delivered",
          });
        }
      }
    }
  }
  return next();
};

routeAutorizationController.canRemoveDish = async (req, res, next) => {
  const orders = await orderController.getDishOrders(req.params.dishId);
  if (Array.isArray(orders)) {
    if (orders.some((order) => !order.delivered)) {
      return res.status(403).render("../views/error", {
        message: "Cannot remove dish until orders are delivered",
      });
    }
  }
  return next();
};

routeAutorizationController.canRemoveOrder = async (req, res, next) => {
  if ((await orderController.get(req.params.orderId)).delivered) {
    return next();
  }
  return res.status(403).render("../views/error", {
    message: "Cannot remove order until it is delivered",
  });
};

module.exports = routeAutorizationController;
