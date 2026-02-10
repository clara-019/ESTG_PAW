const express = require("express");
const router = express.Router();

const workerRouteMw = require("../routesMw/workerRouteMw");
const routeAutorizationController = require("../controllers/routeAutorizationController");

//PRECISA DE MIDDLEWARE DE VALIDAÇÃO DE ADMIN

router.get(
  "/",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isWorker,
  workerRouteMw.dashbord
);

module.exports = router;
