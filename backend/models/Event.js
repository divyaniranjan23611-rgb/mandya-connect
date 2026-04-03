const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: String, required: true }, // e.g., Oct 15 - Oct 24
    location: { type: String, required: true }, // e.g., Srirangapatna
    category: { type: String, required: true }, // Festival, Fair, Cultural
    imageUrl: { type: String, required: true }, // Added for rich UI
    isUpcoming: { type: Boolean, default: true }
});

module.exports = mongoose.model("Event", eventSchema);
