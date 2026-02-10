const dishController = require("../controllers/dishController");
const categoryController = require("../controllers/categoryController");
const orderController = require("../controllers/orderController");

var dishesRouteMw = {};

dishesRouteMw.search = async function (req, res) {
  try {
    const searchQuery = req.query.search;
    const orderBy = req.query.orderBy;
    const doseType = req.query.doseType;
    const categoriesTemp = req.query.categories;
    const categories = [];
    const restaurants = req.query.restaurants;
    if (categoriesTemp && !Array.isArray(categoriesTemp)) {
      categories.push(await categoryController.getByName(categoriesTemp));
    } else if (categoriesTemp) {
      for (const category of categoriesTemp) {
        categories.push(await categoryController.getByName(category));
      }
    }

    const filter = {};
    if (searchQuery) {
      const regex = new RegExp(searchQuery, "i");

      filter.$or = [{ name: regex }, { description: regex }];
    }

    if (doseType) {
      filter[`prices.${doseType}`] = { $ne: null };
    }

    if (categories.length > 0) {
      filter.category = { $in: categories.map((category) => category._id) };
    }

    if (restaurants) {
      filter.restaurantId = { $in: restaurants };
    }
    const dishesTemp = await dishController.getDishesWithFilter(filter);
    const dishes = [];
    for (const dish of dishesTemp) {
      let dishTemp = dish.toObject();
      dishTemp.category = (await categoryController.get(dish.category)).name;
      dishes.push(dishTemp);
    }

    switch (orderBy) {
      case "Price_ascendent":
        dishes.sort((a, b) => a.prices[doseType] - b.prices[doseType]);
        break;
      case "Price_descendent":
        dishes.sort((a, b) => b.prices[doseType] - a.prices[doseType]);
        break;
    }

    res.json(dishes);
  } catch (err) {
    console.log(err);
    res.status(404).json({ message: err });
  }
};

dishesRouteMw.getRestaurantDishes = async function (req, res) {
  try {
    const restaurantId = req.params.id;
    const dishesTemp = await dishController.getRestaurantDishes(restaurantId);
    if (!dishesTemp) {
      return res.status(404).json({ message: "Dishes Not Found" });
    }
    const dishes = [];
    for (const dish of dishesTemp) {
      let dishTemp = dish.toObject();
      dishTemp.category = (await categoryController.get(dish.category)).name;
      dishes.push(dishTemp);
    }
    res.json(dishes);
  } catch (err) {
    res.status(500).json({ message: "Error", error: err });
  }
};

dishesRouteMw.getTopDishes = async (req, res) => {
  try {
    const orders = await orderController.getAll();
    const dishCount = {};

    orders.forEach((order) => {
      if (order.dishes && Array.isArray(order.dishes)) {
        order.dishes.forEach((dish) => {
          dishCount[dish.dishId] =
            (dishCount[dish.dishId] || 0) + dish.quantity;
        });
      }
    });

    const topDishIds = Object.entries(dishCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id]) => id);

    const topDishes = await dishController.getDishes(topDishIds);

    const dishes = [];
    for (const dish of topDishes) {
      let dishTemp = dish.toObject();
      dishTemp.category = (await categoryController.get(dish.category)).name;
      dishes.push(dishTemp);
    }

    res.json(dishes);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar top pratos" });
  }
};

module.exports = dishesRouteMw;
