const mongoose = require("mongoose");

const DishSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  nutricionalInformation: { type: Object},
  category: {
    type: mongoose.Schema.ObjectId,
    ref: "Category",
    required: true,    
  },
  prices: {
    individual: { type: Number, required: true },
    halfDose: { type: Number },
    oneDose: { type: Number },
  },
  image: { type: String, required: true },
  menuId: {
    type: mongoose.Schema.ObjectId,
    ref: "Menu",
    required: true,
  },
  restaurantId: {
    type: mongoose.Schema.ObjectId,
    ref: "Restaurant",
    required: true,
  },
  deleted: { type: Boolean, required: true },
});

module.exports = mongoose.model("Dish", DishSchema);
