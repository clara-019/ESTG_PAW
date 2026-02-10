const orderController = require("../controllers/orderController");

var orderRouteMw = {};

orderRouteMw.getAll = async (req, res) => {
  try {
    const orders = await orderController.getClientOrders(req.user._id);
    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = orderRouteMw;