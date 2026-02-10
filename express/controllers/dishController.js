const Dish = require("../models/dish");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));
var dishController = {};

async function getNutricionalInfo(ingredientText) {
  try {
    const apiKey = "0472a82434724160a0031b4a7d7f99da";
    const url = `https://api.spoonacular.com/recipes/guessNutrition?title=${encodeURIComponent(
      ingredientText
    )}&apiKey=${apiKey}`;
    const response = await fetch(url);
    if (!response.ok) {
      console.error("Erro na API:", response.status, await response.text());
      return null;
    }
    const data = await response.json();

    if (!data || !data.calories || data.calories.value === 0) {
      console.warn(
        "Sem informações nutricionais válidas para:",
        ingredientText
      );
      return null;
    }

    return data;
  } catch (err) {
    console.error("Erro ao chamar a API nutricional:", err);
    return {};
  }
}

dishController.getDishesWithFilter = async function (filter) {
  filter.deleted = false;
  return await Dish.find(filter).populate("category");
};

dishController.getMenuDishes = async function (menuId) {
  return await Dish.find({ menuId, deleted: false }).populate("category");
};

dishController.getRestaurantDishes = async function (restId) {
  return await Dish.find({ restaurantId: restId, deleted: false }).populate(
    "category"
  );
};

dishController.getDishes = async function (dishIds) {
  return await Dish.find({ _id: { $in: dishIds }, deleted: false }).populate(
    "category"
  );
};

dishController.save = async function (tempDish) {
  tempDish.deleted = false;
  const nutricion = await getNutricionalInfo(tempDish.description);
  tempDish.nutricionalInformation = nutricion;
  const dish = new Dish(tempDish);
  await dish.save();
  return dish;
};

dishController.remove = async function (dishId) {
  return await Dish.findOneAndUpdate(
    { _id: dishId, deleted: false },
    {
      $set: {
        deleted: true,
      },
    },
    { new: true }
  );
};

dishController.get = async function (dishId) {
  return await Dish.findOne({ _id: dishId, deleted: false }).populate(
    "category"
  );
};

dishController.update = async function (dish, dishId) {
  let nutricion = dish.nutricionalInformation;
  if (dish.description) {
    const fetchnutricion = await getNutricionalInfo(dish.description);
    if (fetchnutricion) {
      nutricion = fetchnutricion;
    }
  }
  return await Dish.findOneAndUpdate(
    { _id: dishId, deleted: false },
    {
      $set: {
        name: dish.name,
        description: dish.description,
        prices: dish.prices,
        category: dish.category,
        nutricionalInformation: nutricion,
        image: dish.image,
      },
    },
    { new: true }
  );
};

module.exports = dishController;
