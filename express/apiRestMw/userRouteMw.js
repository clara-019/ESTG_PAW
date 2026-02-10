const userController = require("../controllers/userController");

var userRouterMw = {};

userRouterMw.update = async function (req, res) {
  try {
    let user = await userController.update(req.body, req.user._id);
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(400).json({ message: err });
  }
};

userRouterMw.view = async function (req, res) {
  try {
    const user = {};
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(404).json({ message: err });
  }
};

module.exports = userRouterMw;
