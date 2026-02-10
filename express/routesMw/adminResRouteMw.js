const removeController = require("../controllers/removeController");
const restaurantController = require("../controllers/restaurantController");
var adminResRouteMw = {};

//PRECISA DE MIDDLEWARE DE VALIDAÇÃO DE ADMIN RESTAURANTE

adminResRouteMw.dashbord = async function (req, res) {
  try {
    const restaurants = await restaurantController.getAdminsRes(req.user._id);
    res.render("../views/adminResMenu", {
      adminRes: req.user,
      restaurants,
      isWorker: false,
      isRestaurant: true, 
      homePath: '/adminRestaurant',
      title: "Admin Restaurant",
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

module.exports = adminResRouteMw;
