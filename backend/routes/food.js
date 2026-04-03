const express = require("express");
const router = express.Router();
const Food = require("../models/Food");

// GET all food
router.get("/", async (req, res) => {
    try {
        const foodItems = await Food.find();
        res.status(200).json(foodItems);
    } catch (err) {
        res.status(500).json({ message: "Could not fetch food items." });
    }
});

module.exports = router;
