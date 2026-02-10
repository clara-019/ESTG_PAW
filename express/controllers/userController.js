const bcrypt = require("bcryptjs");
const User = require("../models/user");
var userController = {};

userController.getUser = async function (userId) {
  return await User.findOne({ _id: userId, deleted: false });
};

userController.getUserByEmail = async function (email) {
  return await User.findOne({ email, deleted: false });
};

userController.getAdmins = async function () {
  return await User.find({ type: "adminRestaurant", deleted: false });
};

userController.getRestWorkers = async function (restId) {
  return await User.find({
    type: "worker",
    restaurantId: restId,
    deleted: false,
  });
};

userController.save = async function (tempUser) {
  tempUser.password = bcrypt.hashSync(tempUser.password, 10);
  tempUser.deleted = false;
  const user = new User(tempUser);
  await user.save();
  return user;
};

userController.remove = async function (userId) {
  return await User.findOneAndUpdate(
    { _id: userId, deleted: false },
    {
      $set: { deleted: true },
    },
    { new: true }
  );
};

userController.update = async function (user, userId) {
  return await User.findOneAndUpdate(
    { _id: userId, deleted: false },
    {
      $set: {
        name: user.name,
        email: user.email,
        contact: user.contact,
        address: user.address,
      },
    },
    { new: true }
  );
};

userController.updatePassword = async function (userId, password) {
  return await User.findOneAndUpdate(
    { _id: userId, deleted: false },
    {
      $set: { password: bcrypt.hashSync(password, 10) },
    },
    { new: true }
  );
};

module.exports = userController;
