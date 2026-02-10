const removeController = require("../controllers/removeController");
const userController = require("../controllers/userController");

var userRouterMw = {};

userRouterMw.createAdmin = function (req, res) {
  res.render("../views/User/createUser", { title: "Create admin" });
};

userRouterMw.createWorker = function (req, res) {
  res.render("../views/User/createUser", {
    restId: req.params.restId,
    title: "Create Worker",
  });
};

userRouterMw.saveAdmin = async function (req, res) {
  try {
    let admin = req.body;

    admin.type = "adminRestaurant";
    admin.restaurantId = null;

    let savedAdmin = await userController.save(admin);

    console.log("Successfully created an admin.");
    res.redirect("/user/" + savedAdmin._id);
  } catch (err) {
    console.log(err);
    res.status(400).render("../views/error", { message: err });
  }
};

userRouterMw.saveWorker = async function (req, res) {
  try {
    let worker = req.body;

    worker.type = "worker";
    worker.restaurantId = req.params.restId;

    let savedWorker = await userController.save(worker);

    console.log("Successfully created an worker.");
    res.redirect("/user/" + savedWorker._id);
  } catch (err) {
    console.log(err);
    res.status(400).render("../views/error", { message: err });
  }
};

userRouterMw.remove = async function (req, res) {
  try {
    await removeController.removeUser(req.params.userId);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

userRouterMw.edit = async function (req, res) {
  try {
    let user = await userController.getUser(req.params.userId);
    res.render("../views/User/editUser", { user, title: "Edit User" });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

userRouterMw.update = async function (req, res) {
  try {
    let user = await userController.update(req.body, req.params.userId);
    res.render("../views/User/user", { user });
  } catch (err) {
    console.log(err);
    res.status(400).render("../views/error", { message: err });
  }
};

userRouterMw.view = async function (req, res) {
  try {
    let user = await userController.getUser(req.params.userId);
    res.render("../views/User/user", {
      user,
      title: `${user.name} Information`,
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

userRouterMw.editPassword = function (req, res) {
  res.render("../views/User/editPassword", { title: "Edit Password" });
};

userRouterMw.updatePassword = async function (req, res) {
  try {
    await userController.updatePassword(req.user._id, req.body.newPassword);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

module.exports = userRouterMw;
