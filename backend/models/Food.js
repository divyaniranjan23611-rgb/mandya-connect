const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    price: { type: String, default: "₹50 - ₹120" }
});

module.exports = mongoose.model("Food", foodSchema);
