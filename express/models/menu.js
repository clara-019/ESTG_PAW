const mongoose = require("mongoose");

const MenuSchema = new mongoose.Schema({
  name: { type: String, required: true },
  restaurantId: {
    type: mongoose.Schema.ObjectId,
    ref: "Restaurant",
    required: true,
  },
  deleted: { type: Boolean, required: true },
});

MenuSchema.index({ name: 1, restaurantId: 1 }, { unique: true });

module.exports = mongoose.model("Menu", MenuSchema);
