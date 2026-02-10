const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const restaurantRouteMw = require("../routesMw/restaurantRouteMw");
const menuRouteMw = require("../routesMw/menuRouteMw");
const dishRouteMw = require("../routesMw/dishRouteMw");
const orderRouteMw = require("../routesMw/orderRouteMw");

const routeAutorizationController = require("../controllers/routeAutorizationController");
const inputValidationController = require("../controllers/inputValidationController");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/dishImages"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

router.get(
  "/createRest",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdmin,
  restaurantRouteMw.createRes
);

router.post(
  "/saveRest",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdmin,
  inputValidationController.validateRestaurant,
  restaurantRouteMw.saveRes
);

router.get(
  "/removeRest/:restId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.canRemoveRestaurant,
  restaurantRouteMw.removeRes
);

router.get(
  "/editRest/:restId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  restaurantRouteMw.editRes
);

router.post(
  "/updateRest/:restId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  inputValidationController.validateRestaurant,
  restaurantRouteMw.updateRes
);

router.get(
  "/:restId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  restaurantRouteMw.view
);

router.get(
  "/:restId/createMenu",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  menuRouteMw.create
);

router.post(
  "/:restId/saveMenu",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  inputValidationController.validateMenu,
  menuRouteMw.save
);

router.get(
  "/:restId/removeMenu/:menuId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  routeAutorizationController.canRemoveMenu,
  menuRouteMw.remove
);

router.get(
  "/:restId/editMenu/:menuId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  menuRouteMw.edit
);

router.post(
  "/:restId/updateMenu/:menuId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  inputValidationController.validateMenu,
  menuRouteMw.update
);

router.get(
  "/:restId/menu/:menuId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  menuRouteMw.view
);

router.get(
  "/:restId/menu/:menuId/createDish",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  routeAutorizationController.canAddDishToMenu,
  dishRouteMw.create
);

router.post(
  "/:restId/menu/:menuId/saveDish",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  routeAutorizationController.canAddDishToMenu,
  upload.single("image"),
  inputValidationController.validateSaveDish,
  dishRouteMw.save
);

router.get(
  "/:restId/menu/:menuId/removeDish/:dishId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  routeAutorizationController.canRemoveDish,
  dishRouteMw.remove
);

router.get(
  "/:restId/menu/:menuId/editDish/:dishId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  dishRouteMw.edit
);

router.post(
  "/:restId/menu/:menuId/updateDish/:dishId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  upload.single("image"),
  inputValidationController.validateUpdateDish,
  dishRouteMw.update
);

router.get(
  "/:restId/menu/:menuId/dish/:dishId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdminOfRest,
  routeAutorizationController.restaurantIsValidated,
  dishRouteMw.view
);

router.get(
  "/:restId/createOrder",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOrWorkerOfRest,
  routeAutorizationController.restaurantIsValidated,
  orderRouteMw.create
);

router.post(
  "/:restId/saveOrder",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOrWorkerOfRest,
  routeAutorizationController.restaurantIsValidated,
  inputValidationController.validateOrder,
  orderRouteMw.save
);

router.get(
  "/:restId/removeOrder/:orderId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOrWorkerOfRest,
  routeAutorizationController.restaurantIsValidated,
  routeAutorizationController.orderIsNotDelivered,
  routeAutorizationController.canRemoveOrder,
  orderRouteMw.remove
);

router.get(
  "/:restId/editOrder/:orderId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOrWorkerOfRest,
  routeAutorizationController.restaurantIsValidated,
  routeAutorizationController.orderIsDelivered,
  orderRouteMw.edit
);

router.post(
  "/:restId/updateOrder/:orderId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOrWorkerOfRest,
  routeAutorizationController.restaurantIsValidated,
  routeAutorizationController.orderIsDelivered,
  inputValidationController.validateOrder,
  orderRouteMw.update
);

router.get(
  "/:restId/order/:orderId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOrWorkerOfRest,
  routeAutorizationController.restaurantIsValidated,
  orderRouteMw.view
);

router.get(
  "/:restId/deliveredOrder/:orderId",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOrWorkerOfRest,
  routeAutorizationController.restaurantIsValidated,
  routeAutorizationController.orderIsDelivered,
  orderRouteMw.setAsDelivered
);


router.post(
  "/:restId/order/:orderId/setAsPaid",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOrWorkerOfRest,
  orderRouteMw.setAsPaid
);

router.get(
  "/:restId/orders",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdminOrWorkerOfRest,
  routeAutorizationController.restaurantIsValidated,
  orderRouteMw.listOrders
);


module.exports = router;
