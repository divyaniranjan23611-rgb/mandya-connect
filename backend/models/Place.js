const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    category: { type: String, required: true }, // Nature, Temple, Historical
    distance: { type: String, required: true },
    travelOptions: {
        bus: { type: String, default: "₹50 - ₹150" },
        auto: { type: String, default: "₹30 + ₹15/km" },
        taxi: { type: String, default: "₹12 - ₹18/km" }
    },
    travelGuide: {
        bestTime: { type: String, default: "September to March" },
        howToVisit: { type: String, default: "Accessible via road and rail from Mandya/Mysore." },
        tips: { type: String, default: "Carry comfortable walking shoes and water." }
    },
    itinerary: [{ type: String }], // Nearby places
    mapLink: { type: String, required: true }
});

module.exports = mongoose.model("Place", placeSchema);