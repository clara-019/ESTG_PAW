const express = require("express");
const router = express.Router();

const userRouterMw = require("../routesMw/userRouteMw");
const routeAutorizationController = require("../controllers/routeAutorizationController");
const inputValidationController = require("../controllers/inputValidationController")

router.get(
  "/create",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
  userRouterMw.createAdmin
);

router.get(
  "/create/:restId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  userRouterMw.createWorker
);

router.post(
  "/save",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
  inputValidationController.validateSaveUser,
  userRouterMw.saveAdmin
);

router.post(
  "/save/:restId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  inputValidationController.validateSaveUser,
  userRouterMw.saveWorker
);

router.get(
  "/remove/:userId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOfUser,
  routeAutorizationController.canRemoveUser,
  userRouterMw.remove
);

router.get(
  "/edit/:userId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOfUserOrUser,
  userRouterMw.edit
);

router.post(
  "/update/:userId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOfUserOrUser,
  inputValidationController.validateUpdateUser,
  userRouterMw.update
);

router.get(
  "/editPassword",
  routeAutorizationController.verifyTokenAndRole,
  userRouterMw.editPassword
);

router.post(
  "/updatePassword",
  routeAutorizationController.verifyTokenAndRole,
  inputValidationController.validateUpdatePassword,
  userRouterMw.updatePassword
);

router.get(
  "/:userId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOfUser,
  userRouterMw.view
);

module.exports = router;
