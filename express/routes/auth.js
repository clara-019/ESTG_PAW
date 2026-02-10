const express = require("express");
const router = express.Router();
var authRouteMw = require("../routesMw/authRouteMw")

router.get("/", authRouteMw.goToLogin);

router.get("/login", authRouteMw.doubleCheck, authRouteMw.getLogin);

router.post("/logging", authRouteMw.doubleCheck, authRouteMw.login);

router.get("/logout", authRouteMw.logout);

module.exports = router;
