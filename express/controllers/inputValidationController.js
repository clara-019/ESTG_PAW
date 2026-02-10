const fs = require("fs");
const path = require("path");
const Dish = require("../models/dish");
const dishController = require("./dishController");
const userController = require("./userController");
const bcrypt = require("bcryptjs");
const Category = require("../models/category");

const allowedImages = /jpeg|jpg|png|gif|webp/;

var inputValidationController = {};

function validateRequired(value) {
  return value !== undefined && value !== null && value !== "";
}

function validateText(value, { noSpecialChars = false } = {}) {
  if (typeof value !== "string") return false;

  if (noSpecialChars && !/^[a-zA-ZÀ-ÿ\s]+$/.test(value)) return false;

  return true;
}

function validateNumber(value) {
  return !isNaN(parseFloat(value)) && isFinite(parseFloat(value));
}

inputValidationController.validateSaveUser = (req, res, next) => {
  const data = req.body;

  if (!validateRequired(data.name) || !validateText(data.name)) {
    return res.status(400).render("../views/error", {
      message: "The name is required and must be a text",
    });
  }

  if (!validateRequired(data.email)) {
    return res
      .status(400)
      .render("../views/error", { message: "The email is required" });
  }

  if (!validateRequired(data.contact)) {
    return res
      .status(400)
      .render("../views/error", { message: "The contact is required" });
  }

  if (!validateRequired(data.address) || !validateText(data.address)) {
    return res.status(400).render("../views/error", {
      message: "The address is required and must be a text",
    });
  }

  if (!validateRequired(data.password) || !validateText(data.password)) {
    return res.status(400).render("../views/error", {
      message: "The address is required and must be a text",
    });
  }

  next();
};

inputValidationController.validateApiSaveUser = (req, res, next) => {
  const data = req.body;

  if (!validateRequired(data.name) || !validateText(data.name)) {
    return res.status(400).json({
      message: "The name is required and must be a text",
    });
  }

  if (!validateRequired(data.email)) {
    return res.status(400).json({ message: "The email is required" });
  }

  if (!validateRequired(data.contact)) {
    return res.status(400).json({ message: "The contact is required" });
  }

  if (!validateRequired(data.address) || !validateText(data.address)) {
    return res.status(400).json({
      message: "The address is required and must be a text",
    });
  }

  if (!validateRequired(data.password) || !validateText(data.password)) {
    return res.status(400).json({
      message: "The address is required and must be a text",
    });
  }

  next();
};

inputValidationController.validateUpdateUser = (req, res, next) => {
  const data = req.body;

  if (!validateRequired(data.name) || !validateText(data.name)) {
    return res.status(400).render("../views/error", {
      message: "The name is required and must be a text",
    });
  }

  if (!validateRequired(data.email)) {
    return res
      .status(400)
      .render("../views/error", { message: "The email is required" });
  }

  if (!validateRequired(data.contact)) {
    return res
      .status(400)
      .render("../views/error", { message: "The contact is required" });
  }

  if (!validateRequired(data.address) || !validateText(data.address)) {
    return res.status(400).render("../views/error", {
      message: "The address is required and must be a text",
    });
  }

  next();
};

inputValidationController.validateApiUpdateUser = (req, res, next) => {
  const data = req.body;

  if (!validateRequired(data.name) || !validateText(data.name)) {
    return res.status(400).json({
      message: "The name is required and must be a text",
    });
  }

  if (!validateRequired(data.email)) {
    return res.status(400).json({ message: "The email is required" });
  }

  if (!validateRequired(data.contact)) {
    return res.status(400).json({ message: "The contact is required" });
  }

  if (!validateRequired(data.address) || !validateText(data.address)) {
    return res.status(400).json({
      message: "The address is required and must be a text",
    });
  }

  next();
};

inputValidationController.validateRestaurant = (req, res, next) => {
  const data = req.body;

  if (!validateRequired(data.name) || !validateText(data.name)) {
    return res.status(400).render("../views/error", {
      message: "The name is required and must be a text",
    });
  }

  if (!validateRequired(data.email)) {
    return res
      .status(400)
      .render("../views/error", { message: "The email is required" });
  }

  if (!validateRequired(data.contact)) {
    return res
      .status(400)
      .render("../views/error", { message: "The contact is required" });
  }

  if (!validateRequired(data.address) || !validateText(data.address)) {
    return res.status(400).render("../views/error", {
      message: "The address is required and must be a text",
    });
  }

  if (!validateRequired(data.category) || !validateText(data.category)) {
    return res.status(400).render("../views/error", {
      message: "The category is required and must be a text",
    });
  }

  if (!validateRequired(data.description) || !validateText(data.description)) {
    return res.status(400).render("../views/error", {
      message: "The description is required and must be a text",
    });
  }

  next();
};

inputValidationController.validateMenu = (req, res, next) => {
  const data = req.body;

  if (!validateRequired(data.name) || !validateText(data.name)) {
    return res.status(400).render("../views/error", {
      message: "The name is required and must be a text",
    });
  }

  next();
};

inputValidationController.validateSaveDish = async (req, res, next) => {
  const data = req.body;
  if (
    !validateRequired(req.file) ||
    !allowedImages.test(req.file.mimetype) ||
    !allowedImages.test(path.extname(req.file.originalname).toLowerCase())
  ) {
    return res.status(400).render("../views/error", {
      message: "An image is required",
    });
  }

  const imageName = req.file.filename;

  if (!validateRequired(data.name) || !validateText(data.name)) {
    fs.unlink("./public/dishImages/" + imageName, (err) => {
      if (err) {
        console.error("Erro ao apagar a imagem:", err);
      }
    });
    return res.status(400).render("../views/error", {
      message: "The name is required and must be a text",
    });
  }

  if (!validateRequired(data.description) || !validateText(data.description)) {
    fs.unlink("./public/dishImages/" + imageName, (err) => {
      if (err) {
        console.error("Erro ao apagar a imagem:", err);
      }
    });
    return res.status(400).render("../views/error", {
      message: "The description is required and must be a text",
    });
  }

  const categoryExists = await Category.findOne({
    _id: data.category,
    deleted: false,
  });
  if (!validateRequired(data.category) || !categoryExists) {
    fs.unlink("./public/dishImages/" + imageName, (err) => {
      if (err) {
        console.error("Erro ao apagar a imagem:", err);
      }
    });
    return res.status(400).render("../views/error", {
      message: "The category is required and must be one of the options",
    });
  }

  if (!data.prices) data.prices = {};

  if (
    !validateRequired(data.prices.individual) ||
    !validateNumber(data.prices.individual) ||
    0 >= data.prices.individual
  ) {
    fs.unlink("./public/dishImages/" + imageName, (err) => {
      if (err) {
        console.error("Erro ao apagar a imagem:", err);
      }
    });
    return res.status(400).render("../views/error", {
      message: "The price of individual dish is required and must be a number",
    });
  }

  if (
    validateRequired(data.prices.halfDose) &&
    (!validateNumber(data.prices.halfDose) || 0 >= data.prices.halfDose)
  ) {
    fs.unlink("./public/dishImages/" + imageName, (err) => {
      if (err) {
        console.error("Erro ao apagar a imagem:", err);
      }
    });
    return res.status(400).render("../views/error", {
      message: "The price of half dose must be a number",
    });
  }

  if (
    validateRequired(data.prices.oneDose) &&
    (!validateNumber(data.prices.oneDose) || 0 >= data.prices.oneDose)
  ) {
    fs.unlink("./public/dishImages/" + imageName, (err) => {
      if (err) {
        console.error("Erro ao apagar a imagem:", err);
      }
    });
    fs.unlink("./public/dishImages/" + imageName, (err) => {
      if (err) {
        console.error("Erro ao apagar a imagem:", err);
      }
    });
    return res.status(400).render("../views/error", {
      message: "The price of one dose must be a number",
    });
  }
  next();
};

inputValidationController.validateUpdateDish = async (req, res, next) => {
  const data = req.body;
  if (req.file) {
    var imageName = req.file.filename;
  }
  if (!validateRequired(data.name) || !validateText(data.name)) {
    if (req.file) {
      fs.unlink("./public/dishImages/" + imageName, (err) => {
        if (err) {
          console.error("Erro ao apagar a imagem:", err);
        }
      });
    }
    return res.status(400).render("../views/error", {
      message: "The name is required and must be a text",
    });
  }

  if (!validateRequired(data.description) || !validateText(data.description)) {
    if (req.file) {
      fs.unlink("./public/dishImages/" + imageName, (err) => {
        if (err) {
          console.error("Erro ao apagar a imagem:", err);
        }
      });
    }
    return res.status(400).render("../views/error", {
      message: "The description is required and must be a text",
    });
  }

  const categoryExists = await Category.findOne({
    _id: data.category,
    deleted: false,
  });
  if (!validateRequired(data.category) || !categoryExists) {
    if (req.file) {
      fs.unlink("./public/dishImages/" + imageName, (err) => {
        if (err) {
          console.error("Erro ao apagar a imagem:", err);
        }
      });
    }
    return res.status(400).render("../views/error", {
      message: "The category is required and must be one of the options",
    });
  }

  if (!data.prices) data.prices = {};

  if (
    !validateRequired(data.prices.individual) ||
    !validateNumber(data.prices.individual) ||
    0 >= data.prices.individual
  ) {
    fs.unlink("./public/dishImages/" + imageName, (err) => {
      if (err) {
        console.error("Erro ao apagar a imagem:", err);
      }
    });
    return res.status(400).render("../views/error", {
      message:
        "The price of individual dish is required and must be a number and greater than 0",
    });
  }

  if (
    validateRequired(data.prices.halfDose) &&
    (!validateNumber(data.prices.halfDose) || 0 >= data.prices.halfDose)
  ) {
    fs.unlink("./public/dishImages/" + imageName, (err) => {
      if (err) {
        console.error("Erro ao apagar a imagem:", err);
      }
    });
    return res.status(400).render("../views/error", {
      message: "The price of half dose must be a number and greater than 0",
    });
  }

  if (
    validateRequired(data.prices.oneDose) &&
    (!validateNumber(data.prices.oneDose) || 0 >= data.prices.oneDose)
  ) {
    fs.unlink("./public/dishImages/" + imageName, (err) => {
      if (err) {
        console.error("Erro ao apagar a imagem:", err);
      }
    });
    return res.status(400).render("../views/error", {
      message: "The price of one dose must be a numbera and greater than 0",
    });
  }

  if (
    validateRequired(req.file) &&
    (!allowedImages.test(req.file.mimetype) ||
      !allowedImages.test(path.extname(req.file.originalname).toLowerCase()))
  ) {
    if (req.file) {
      fs.unlink("./public/dishImages/" + imageName, (err) => {
        if (err) {
          console.error("Erro ao apagar a imagem:", err);
        }
      });
    }
    fs.unlink("./public/dishImages/" + imageName, (err) => {
      if (err) {
        console.error("Erro ao apagar a imagem:", err);
      }
    });
    return res.status(400).render("../views/error", {
      message: "An image is required",
    });
  }

  next();
};

inputValidationController.validateCheckout = async (req, res, next) => {
  try {
    const restaurantId = req.body.cartItems[0].dish.restaurantId;

    for (const item of req.body.cartItems) {
      const tempDish = await dishController.get(item.dish._id);
      if (restaurantId !== tempDish.restaurantId.toString()) {
        return res.status(400).json({
          message: "The dish is not owned by the restaurant",
        });
      }

      if (!validateRequired(tempDish.prices[item.doseType])) {
        return res.status(400).json({
          message: "The dish dose type selected does not exist",
        });
      }

      if (
        !validateRequired(item.quantity) ||
        !validateNumber(item.quantity) ||
        0 >= item.quantity ||
        !Number.isInteger(Number(item.quantity))
      ) {
        return res.status(400).json({
          message: "The quantity is required and must be a positive integer",
        });
      }
      item.dish = tempDish;
    }
    return next();
  } catch (err) {
    res.status(400).json({ message: "Invalid cart" });
  }
};

inputValidationController.validateOrder = async (req, res, next) => {
  try {
    const data = req.body;

    if (!validateRequired(data.clientName) || !validateText(data.clientName)) {
      return res.status(400).render("../views/error", {
        message: "The client name is required and must be a text",
      });
    }

    if (!validateRequired(data.clientContact)) {
      return res.status(400).render("../views/error", {
        message: "The client contact is required",
      });
    }

    if (!validateRequired(data.clientTaxId)) {
      data.clientTaxId = "";
    }

    req.body.dishes = req.body.dishes.filter(
      (dish) => typeof dish.dishId !== "undefined"
    );

    const dishMap = {};
    for (const dish of req.body.dishes) {
      const key = `${dish.dishId}_${dish.doseType}`;
      if (!dishMap[key]) {
        dishMap[key] = { ...dish };
      } else {
        dishMap[key].quantity =
          Number(dishMap[key].quantity) + Number(dish.quantity);
      }
    }
    req.body.dishes = Object.values(dishMap);
    s;

    for (const dish of req.body.dishes) {
      const tempDish = await dishController.get(dish.dishId);
      if (req.params.restId !== tempDish.restaurantId.toString()) {
        return res.status(400).render("../views/error", {
          message: "The dish is not owned by the restaurant",
        });
      }

      if (!validateRequired(tempDish.prices[dish.doseType])) {
        return res.status(400).render("../views/error", {
          message: "The dish dose type selected does not exist",
        });
      }

      if (
        !validateRequired(dish.quantity) ||
        !validateNumber(dish.quantity) ||
        0 > dish.quantity ||
        !Number.isInteger(Number(dish.quantity))
      ) {
        return res.status(400).render("../views/error", {
          message: "The quantity is required and must be a positive integer",
        });
      }
    }

    return next();
  } catch (err) {
    res.status(400).render("../views/error", { message: "Invalid dish id" });
  }
};

inputValidationController.validateUpdatePassword = async function (
  req,
  res,
  next
) {
  try {
    const password = (await userController.getUser(req.user._id)).password;
    if (
      !validateRequired(req.body.oldPassword) ||
      !validateText(req.body.oldPassword)
    ) {
      return res.status(400).render("../views/error", {
        message: "The old password is required and must be text",
      });
    }

    if (
      !validateRequired(
        req.body.newPassword || !validateText(req.body.newPassword)
      )
    ) {
      return res.status(400).render("../views/error", {
        message: "The new password is required and must be a text",
      });
    }

    if (
      !validateRequired(
        req.body.confirmNewPassword ||
          !validateText(req.body.confirmNewPassword)
      )
    ) {
      return res.status(400).render("../views/error", {
        message: "You need to confirm the password, and it must be text",
      });
    }

    const isMatch = await bcrypt.compare(req.body.oldPassword, password);
    if (!isMatch) {
      return res.status(400).render("../views/error", {
        message: "The old password is incorrect",
      });
    }

    if (req.body.newPassword !== req.body.confirmNewPassword) {
      return res.status(400).render("../views/error", {
        message:
          "To confirm the password both new password fields must have the same password",
      });
    }
    return next();
  } catch (err) {
    res.status(404).render("../views/error", { message: "User not found" });
  }
};

module.exports = inputValidationController;
