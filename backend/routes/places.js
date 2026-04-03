const express = require("express");
const router = express.Router();
const Place = require("../models/Place");

// GET all places
router.get("/", async (req, res) => {
    try {
        const places = await Place.find();
        res.status(200).json(places);
    } catch (err) {
        res.status(500).json({ message: "Something went wrong. Please try again." });
    }
});

// GET single place by ID
router.get("/:id", async (req, res) => {
    try {
        const place = await Place.findById(req.params.id);
        if (!place) return res.status(404).json({ message: "Place not found." });
        res.status(200).json(place);
    } catch (err) {
        res.status(500).json({ message: "Error fetching place details." });
    }
});

module.exports = router;