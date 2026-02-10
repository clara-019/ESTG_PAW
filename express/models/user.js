const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: {
    type: String,
    unique: true,
    required: true,
    lowercase: true,
    trim: true,
  },
  contact: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: function (value) {
        return /^\d{9}$/.test(value);
      },
      message: "The contact number must contain exactly 9 digits.",
    },
  },
  address: { type: String, required: true },
  password: { type: String, required: true },
  type: {
    type: String,
    required: true,
    enum: {
      values: ["worker", "adminRestaurant", "admin", "client"],
      message: "The type must be worker, adminRestaurant or client",
    },
  },
  restaurantId: { type: mongoose.Schema.ObjectId, ref: "Restaurant" },
  deleted: { type: Boolean, required: true },
});

module.exports = mongoose.model("User", UserSchema);
