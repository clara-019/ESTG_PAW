const express = require("express");
const router = express.Router();
const adminResRouteMw = require("../routesMw/adminResRouteMw");
const routeAutorizationController = require("../controllers/routeAutorizationController");

//PRECISA DE MIDDLEWARE DE VALIDAÇÃO DE ADMIN RESTAURANTE

router.get(
  "/",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isRestaurantAdmin,
  adminResRouteMw.dashbord
);

module.exports = router;
