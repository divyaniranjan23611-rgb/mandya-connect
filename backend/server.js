require("dotenv").config({ path: "./backend/.env" });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const placeRoutes = require("./routes/places");
const foodRoutes = require("./routes/food");
const eventRoutes = require("./routes/events");

app.use("/api/places", placeRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/events", eventRoutes);

// Database Connection
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Root route
app.get("/", (req, res) => {
    res.send("Mandya Tourism API is Running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});