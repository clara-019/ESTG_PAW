const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const mongoose = require("mongoose");
const fs = require("fs");
const cors = require("cors");

mongoose.Promise = global.Promise;

mongoose
  .connect(
    "mongodb+srv://joao:XQcZboldo9Zl5Q3o@cluster.57iiz1w.mongodb.net/test"
  )
  .then(() => console.log("connection successful"))
  .catch((err) => console.error(err));

const dishImages = path.join(__dirname, "public/dishImages");
const deletedDishImages = path.join(__dirname, "public/deletedDishImages");
fs.mkdirSync(dishImages, { recursive: true });
fs.mkdirSync(deletedDishImages, { recursive: true });

const authRouter = require("./routes/auth");
const adminRouter = require("./routes/admin");
const adminResRouter = require("./routes/adminRes");
const restaurantRouter = require("./routes/restaurant");
const userRouter = require("./routes/user");
const workerRouter = require("./routes/worker");

const apiRouter = require("./apiRest/api");
const stripeRouter = require("./apiRest/stripe");

const { swaggerUi, swaggerSpec } = require("./swagger");

const app = express();

app.use(cors());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(logger("dev"));

app.use("/api/stripe", stripeRouter);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use("/dishImages", express.static(dishImages));

app.use("/", authRouter);
app.use("/admin", adminRouter);
app.use("/adminRestaurant", adminResRouter);
app.use("/restaurant", restaurantRouter);
app.use("/user", userRouter);
app.use("/worker", workerRouter);

app.use("/api", apiRouter);

app.use(function (req, res, next) {
  next(createError(404));
});

app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
