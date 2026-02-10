const menuController = require("../controllers/menuController");
const dishController = require("../controllers/dishController");
const orderController = require("../controllers/orderController");

const deleteImage = (imageName) => {
  const imagePath = path.join(__dirname, "public/dishImages", imageName);

  fs.unlink(imagePath, (err) => {
    if (err) {
      console.error("Erro ao apagar a imagem:", err);
    }
  });
};

var orderRouteMw = {};

orderRouteMw.create = async function (req, res) {
  try {
    const menus = await menuController.getRestaurantMenus(req.params.restId);
    const dishes = await dishController.getRestaurantDishes(req.params.restId);
    if (dishes.length === 0) {
      return res
        .status(400)
        .render("../views/error", { message: "No dishes available" });
    }
    res.render("../views/Order/createOrder", {
      restId: req.params.restId,
      menus,
      dishes,
      userType: req.user.type,
      title: "Create Order",
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

orderRouteMw.save = async function (req, res) {
  try {
    req.body.employeeId = req.user.id;
    req.body.restaurantId = req.params.restId;
    req.body.delivered = false;
    req.body.totalPrice = 0;
    for (const dish of req.body.dishes) {
      const tempDish = await dishController.get(dish.dishId);
      dish.name = tempDish.name;
      dish.price = tempDish.prices[dish.doseType];
      req.body.totalPrice += dish.price * dish.quantity;
    }
    const order = await orderController.save(req.body);
    res.redirect("/restaurant/" + req.params.restId + "/order/" + order._id);
  } catch (err) {
    console.log(err);
    res.status(400).render("../views/error", { message: err });
  }
};

orderRouteMw.remove = async function (req, res) {
  try {
    await orderController.remove(req.params.orderId);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

orderRouteMw.edit = async function (req, res) {
  try {
    const menus = await menuController.getRestaurantMenus(req.params.restId);
    const dishes = await dishController.getRestaurantDishes(req.params.restId);
    const order = await orderController.get(req.params.orderId);
    res.render("../views/Order/editOrder", {
      restId: req.params.restId,
      order,
      menus,
      dishes,
      userType: req.user.type,
      title: "Edit Order",
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

orderRouteMw.update = async function (req, res) {
  try {
    await orderController.update(req.body, req.params.orderId);
    res.redirect(
      "/restaurant/" + req.params.restId + "/order/" + req.params.orderId
    );
  } catch (err) {
    console.log(err);
    res.status(400).render("../views/error", { message: err });
  }
};

orderRouteMw.view = async function (req, res) {
  try {
    let order = await orderController.get(req.params.orderId);
    res.render("../views/Order/order", {
      order,
      restId: req.params.restId || order.restaurantId,
      userType: req.user.type,
      title: `Order - ${order.clientName}`,
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

orderRouteMw.setAsDelivered = async function (req, res) {
  try {
    await orderController.setAsDelivered(req.params.orderId);
    res.redirect(
      "/restaurant/" + req.params.restId + "/order/" + req.params.orderId
    );
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

orderRouteMw.setAsPaid = async function (req, res) {
  try {
    await orderController.setAsPaid(req.params.orderId);
    res.redirect(
      "/restaurant/" + req.params.restId + "/order/" + req.params.orderId
    );
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

orderRouteMw.listOrders = async function (req, res) {
  try {
    const { delivered } = req.query;
    let filter = {};
    if (delivered === "" || delivered === undefined) {
    } else {
      filter.delivered = delivered === "true";
      console.log("Filter delivered:", filter.delivered);
    }

    const orders = await orderController.getRestOrdersWithFilter(
      req.params.restId,
      filter
    );

    console.log("Orders:", orders);

    res.render("../views/Order/listOrders", {
      orders,
      selectedDelivered: delivered,
      restId: req.params.restId,
      title: "Orders",
      isWorker: req.user.type === "worker", // <-- ADICIONA ESTA LINHA
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};
module.exports = orderRouteMw;
