const express = require("express");
const router = express.Router();
const authRouter = require("./auth");
const userRouter = require("./user");
const dishesRouter = require("./dishes");
const restaurantRouter = require("./restaurant");
const menusRouter = require("./menus");
const categoriesRouter = require("./categories")
const orderRouter = require("./order");

router.use("/auth", authRouter);
router.use("/user", userRouter);
router.use("/dishes", dishesRouter);
router.use("/restaurant", restaurantRouter);
router.use("/menus", menusRouter);
router.use("/categories", categoriesRouter);
router.use("/orders", orderRouter);

module.exports = router;
