const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("../jwt_secret/config");
const userController = require("../controllers/userController");

var authRouteMw = {};

authRouteMw.login = async function (req, res) {
  const email = req.body.email;
  const password = req.body.password;
  try {
    const userTemp = await userController.getUserByEmail(email);

    if (userTemp.type !== "client") {
      return res
        .status(403)
        .json({
          redirect: "http://127.0.0.1:3000/login",
          message: "Invalid user type",
        });
    }

    const isMatch = await bcrypt.compare(password, userTemp.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: userTemp._id, type: userTemp.type },
      config.secret,
      {
        expiresIn: "1d",
      }
    );

    const user = {};
    user.name = userTemp.name;
    user.email = userTemp.email;
    user.contact = userTemp.contact;
    user.address = userTemp.address;
    user.token = token;

    return res.json(user);
  } catch (err) {
    console.log(err);
    return res.status(404).json({ message: err });
  }
};

authRouteMw.register = async function (req, res) {
  try {
    req.body.type = "client";
    const userTemp = await userController.save(req.body);

    const token = jwt.sign(
      { id: userTemp._id, type: userTemp.type },
      config.secret,
      {
        expiresIn: "1d",
      }
    );

    const user = {};
    user.name = userTemp.name;
    user.email = userTemp.email;
    user.contact = userTemp.contact;
    user.address = userTemp.address;
    user.token = token;

    return res.json(user);
  } catch (err) {
    console.log(err);
    return res.status(404).json({ message: err });
  }
};

module.exports = authRouteMw;
