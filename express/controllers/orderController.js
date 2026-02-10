const order = require("../models/order");
const Order = require("../models/order");
var orderController = {};

orderController.getAll = async function () {
  return await Order.find({ deleted: false });
};

orderController.getUserOrders = async function (userId) {
  return await Order.find({ employeeId: userId, deleted: false });
};

orderController.getRestOrders = async function (restId) {
  return await Order.find({
    restaurantId: restId,
    deleted: false,
  });
};

orderController.getRestOrdersWithFilter = async function (restId, filter) {
  filter.deleted = false;
  filter.restaurantId = restId;
  return await Order.find(filter);
};

orderController.getClientOrders = async function (clientId) {
  return await Order.find({ clientId: clientId, deleted: false });
};

orderController.getDishOrders = async function (dishId) {
  return await order.find({ "dishes.dishId": dishId, deleted: false });
};

orderController.getOrderBySessionId = async function (sessionId) {
  return await Order.findOne({ stripeSessionId: sessionId, deleted: false });
};

orderController.save = async function (tempOrder) {
  tempOrder.deleted = false;
  const order = new Order(tempOrder);
  await order.save();
  return order;
};

orderController.remove = async function (orderId) {
  return await Order.findOneAndUpdate(
    { _id: orderId, deleted: false },
    {
      $set: {
        deleted: true,
      },
    },
    { new: true }
  );
};

orderController.get = async function (orderId) {
  return await Order.findOne({ _id: orderId, deleted: false });
};

orderController.update = async function (order, orderId) {
  const currentOrder = await Order.findOne({ _id: orderId, deleted: false });
  if (currentOrder.paid) {
    throw new Error("Cannot edit a paid order");
  }
  return await Order.findOneAndUpdate(
    { _id: orderId, deleted: false },
    {
      $set: {
        clientName: order.clientName,
        clientContact: order.clientContact,
        clientTaxId: order.clientTaxId,
        dishes: order.dishes,
        delivered: false,
        date: Date.now(),
      },
    },
    { new: true }
  );
};

orderController.setAsDelivered = async function (orderId) {
  return await Order.findOneAndUpdate(
    { _id: orderId, deleted: false },
    {
      $set: {
        delivered: true,
      },
    },
    { new: true }
  );
};

orderController.setAsPaid = async function (orderId) {
  return await Order.findOneAndUpdate(
    { _id: orderId, deleted: false },
    { $set: { paid: true } },
    { new: true }
  );
};

orderController.getDeliveredOrders = async function () {
  return await Order.find({ delivered: true });
};

orderController.getNotDeliveredOrders = async function () {
  return await Order.find({ delivered: false });
};
module.exports = orderController;
