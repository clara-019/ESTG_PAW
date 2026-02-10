const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema({
  name: { type: String, require: true, unique: true },
  address: { type: String, require: true },
  email: { type: String, trim: true },
  contact: {
    type: String,
    trim: true,
    validate: {
      validator: function (value) {
        return /^\d{9}$/.test(value);
      },
      message: "The contact number must contain exactly 9 digits.",
    },
  },
  category: { type:String , required :true},
  description: { type: String, required: true },
  adminId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  validated: { type: Boolean, required: true },
  deleted: { type: Boolean, required: true },
});

module.exports = mongoose.model("Restaurant", RestaurantSchema);
