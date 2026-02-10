const orderController = require("../controllers/orderController");
const restaurantController = require("../controllers/restaurantController");

var restaurantRouteMw = {};

restaurantRouteMw.getNames = (req, res) => {
  try {
    restaurantController
      .getAllValid()
      .then((restaurants) => {
        if (!restaurants) {
          return res.status(404).json({ message: "No restaurants found" });
        }

        res.json(restaurants);
      })
      .catch((err) => {
        console.error(err);
        res.status(500).json({ message: "Error retrieving restaurant names" });
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

restaurantRouteMw.get = (req, res) => {
  try {
    const restaurantId = req.params.id;
    restaurantController
      .get(restaurantId)
      .then((restaurant) => {
        if (!restaurant) {
          return res.status(404).json({ message: "Restaurant not found" });
        }

        res.json(restaurant);
      })
      .catch((err) => {
        console.error(err);
        res.status(500).json({ message: "Error retrieving restaurant" });
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

restaurantRouteMw.getTopRestaurants = async function (req, res) {
  try {
    const orders = await orderController.getAll();
    const restCount = {};

    orders.forEach((order) => {
      if (order.restaurantId) {
        restCount[order.restaurantId] =
          (restCount[order.restaurantId] || 0) + 1;
      }
    });

    const topRestIds = Object.entries(restCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id]) => id);

    const topRests = await restaurantController.getMany(topRestIds);

    const result = topRests.map((rest) => ({
      ...rest.toObject(),
      count: restCount[rest._id],
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar top restaurantes" });
  }
};

module.exports = restaurantRouteMw;
