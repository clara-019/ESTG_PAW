const userController = require("../controllers/userController");
const orderController = require("../controllers/orderController");
var workerRouteMw = {};

workerRouteMw.dashbord = async function (req, res) {
  try {
    const user = await userController.getUser(req.user.id);
    const {delivered} = req.query;
    let filter = {};
    if (delivered !== undefined && delivered !== "") filter.delivered = delivered === "true";
    const orders = await orderController.getRestOrders(user.restaurantId);
    res.render("../views/workerMenu", { 
      user, 
      orders, 
      title: "Worker Menu",
      isWorker: true,
      homePath: "/worker", 
      selectedDelivered: delivered,
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

module.exports = workerRouteMw;
