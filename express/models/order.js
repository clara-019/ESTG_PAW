const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  clientName: { type: String, require: true },
  clientContact: {
    type: String,
    require: true,
    trim: true,
    validate: {
      validator: function (value) {
        return /^\d{9}$/.test(value);
      },
      message: "The contact number must contain exactly 9 digits.",
    },
  },
  clientTaxId: {
    type: String,
    trim: true,
    validate: {
      validator: function (value) {
        return /^\d{9}$/.test(value) || value === "";
      },
      message: "The client tax id must contain exactly 9 digits.",
    },
  },
  dishes: [
    {
      dishId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Dish",
        require: true,
      },
      doseType: {
        type: String,
        required: true,
        trim: true,
        enum: {
          values: ["individual", "halfDose", "oneDose"],
          message: "The dishPrice must be meat, fish, vegetarian or dessert",
        },
      },
      name: {
        type: String,
        required: true,
      },
      price: {
        type: Number,
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
      },
    },
  ],
  totalPrice: { type: Number, required: true },
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant" },
  delivered: { type: Boolean, required: true },
  date: { type: Date, default: Date.now },
  deleted: { type: Boolean, required: true },
  paid: { type: Boolean, required: true, default: false },
  stripeSessionId: { type: String, unique: true, required: false },
});
module.exports = mongoose.model("Order", OrderSchema);
