const fs = require("fs");

const userController = require("./userController");
const restaurantController = require("./restaurantController");
const menuController = require("./menuController");
const dishController = require("./dishController");
const orderController = require("./orderController");

var removeController = {};

removeController.removeUser = async function (userId) {
  const user = await userController.getUser(userId);

  if (user.type === "adminRestaurant") {
    const restaurants = await restaurantController.getAdminsRes(user._id);
    if (Array.isArray(restaurants)) {
      restaurants.forEach(async (restaurant) => {
        await removeController.removeRestaurant(restaurant._id);
      });
    }
  } else if (user.type === "worker") {
    const orders = await orderController.getUserOrders(user._id);
    if (Array.isArray(orders)) {
      orders.forEach(async (order) => {
        await orderController.remove(order._id);
      });
    }
  }
  return await userController.remove(userId);
};

removeController.removeRestaurant = async function (restId) {
  const workers = await userController.getRestWorkers(restId);
  if (Array.isArray(workers)) {
    workers.forEach(async (worker) => {
      await removeController.removeUser(worker._id);
    });
  }
  const menus = await menuController.getRestaurantMenus(restId);
  if (Array.isArray(menus)) {
    menus.forEach(async (menu) => {
      await removeController.removeMenu(menu._id);
    });
  }
  return await restaurantController.remove(restId);
};

removeController.removeMenu = async function (menuId) {
  const dishes = await dishController.getMenuDishes(menuId);
  if (Array.isArray(dishes)) {
    dishes.forEach(async (dish) => {
      const imageName = (await dishController.get(dish._id)).image;
      await removeController.removeDish(dish._id);
      fs.unlink("./public/dishImages/" + imageName, (err) => {
        if (err) {
          console.error("Erro ao apagar a imagem:", err);
        }
      });
    });
  }
  return await menuController.remove(menuId);
};

removeController.removeDish = async function (dishId) {
  const orders = await orderController.getDishOrders(dishId);
  if (Array.isArray(orders)) {
    orders.forEach(async (order) => {
      await orderController.remove(order._id);
    });
  }
  return await dishController.remove(dishId);
};

module.exports = removeController;
