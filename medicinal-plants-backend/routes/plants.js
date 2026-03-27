const express    = require('express');
const router     = express.Router();
const Plant      = require('../models/plant');
const PlantUse   = require('../models/plantuse');
const SideEffect = require('../models/sideeffect');
const Recipe     = require('../models/recipe');

// GET all plants
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const plants = await Plant.find()
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    res.json(plants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET search plants
router.get('/search', async (req, res) => {
  try {
    const { q, category } = req.query;
    let query = {};
    if (q) {
      query.$or = [
        { commonName:     { $regex: q, $options: 'i' } },
        { scientificName: { $regex: q, $options: 'i' } },
        { tags:           { $regex: q, $options: 'i' } }
      ];
    }
    if (category && category !== 'all') {
      query.category = category;
    }
    const plants = await Plant.find(query).limit(24);
    res.json(plants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single plant full profile
router.get('/:id', async (req, res) => {
  try {
    const plant       = await Plant.findById(req.params.id);
    const uses        = await PlantUse.find({ plantId: req.params.id });
    const sideEffects = await SideEffect.find({ plantId: req.params.id });
    const recipes     = await Recipe.find({ plantId: req.params.id });
    res.json({ plant, uses, sideEffects, recipes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST image search
router.post('/image-search', async (req, res) => {
  try {
    const { image } = req.body;
    // Claude Vision API integration goes here
    res.json({ message: 'AI integration pending' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST camera scan
router.post('/scan', async (req, res) => {
  try {
    const { image } = req.body;
    // Claude Vision API integration goes here
    res.json({ message: 'AI integration pending' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;