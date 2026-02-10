const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("../jwt_secret/config");
const userController = require("../controllers/userController");

var authRouteMw = {};

authRouteMw.doubleCheck = function (req, res, next) {
  const token = req.cookies.jwt;

  if (token) {
    jwt.verify(token, config.secret, (err, decodedToken) => {
      if (err) {
        console.log(err.message);
        next();
      } else {
        res.redirect("/" + decodedToken.type);
      }
    });
  } else {
    next();
  }
};

authRouteMw.goToLogin = function (req, res) {
  res.redirect("/login");
};

authRouteMw.getLogin = function (req, res) {
  res.render("login");
};

authRouteMw.login = async function (req, res) {
  const email = req.body.email;
  const password = req.body.password;
  console.log(email);
  console.log(password);
  try {
    const user = await userController.getUserByEmail(email);

    if (user.type !== "admin" && user.type !== "adminRestaurant" && user.type !== "worker") {
      return res.redirect('http://localhost:4200/login');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res
        .status(400)
        .render("../views/error", { message: "Invalid password" });
    }

    const token = jwt.sign({ id: user._id, type: user.type }, config.secret, {
      expiresIn: "1d",
    });

    res.cookie("jwt", token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
    res.redirect("/" + user.type);
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

authRouteMw.logout = function (req, res) {
  res.clearCookie("jwt", "", { maxAge: 1 });
  res.redirect("/login");
};

module.exports = authRouteMw;
