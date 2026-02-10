const Restaurant = require("../models/restaurant");
const dishController = require("./dishController");
var restaurantController = {};

restaurantController.get = async function (restId) {
  return await Restaurant.findOne({ _id: restId, deleted: false });
};

restaurantController.getAllValid = async function () {
  return await Restaurant.find({ deleted: false , validated: true });
};

restaurantController.getAdminsRes = async function (adminId) {
  return await Restaurant.find({ adminId, deleted: false });
};

restaurantController.save = async function (tempRestaurant) {
  tempRestaurant.deleted = false;
  const restaurant = new Restaurant(tempRestaurant);
  return await restaurant.save();
};

restaurantController.remove = async function (restId) {
  return await Restaurant.findByIdAndUpdate(
    { _id: restId, deleted: false },
    { $set: { deleted: true } },
    { new: true }
  );
};

restaurantController.update = async function (restaurant, restId) {
  return await Restaurant.findOneAndUpdate(
    { _id: restId, deleted: false },
    {
      $set: {
        name: restaurant.name,
        email: restaurant.email,
        contact: restaurant.contact,
        address: restaurant.address,
        category: restaurant.category,
        description: restaurant.description,
        validated: false,
      },
    },
    { new: true }
  );
};

restaurantController.getAllInvalid = async function () {
  return await Restaurant.find({ validated: false, deleted: false });
};

restaurantController.setAsValid = async function (restId) {
  return await Restaurant.findByIdAndUpdate(
    { _id: restId, deleted: false },
    { $set: { validated: true } },
    { new: true }
  );
};

restaurantController.listDishes = async function (restId, filter = {}) {
  filter.restaurantId = restId;
  return await dishController.getDishesWithFilter(filter);
};

restaurantController.getMany = async function (ids) {
  return await Restaurant.find({ _id: { $in: ids }, deleted: false });
};

module.exports = restaurantController;
