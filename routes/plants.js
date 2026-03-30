const express = require("express");
const router = express.Router();
const Plant = require("../models/Plant");

// ✅ Add plant
router.post("/", async (req, res) => {
  try {
    const plant = new Plant(req.body);
    await plant.save();
    res.json(plant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all plants
router.get("/", async (req, res) => {
  try {
    const plants = await Plant.find();
    res.json(plants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Search by name + location
router.get("/search", async (req, res) => {
  try {
    const { name, location } = req.query;

    let query = {};

    if (name) {
      query.name = { $regex: name, $options: "i" };
    }

    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    const plants = await Plant.find(query);
    res.json(plants);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;