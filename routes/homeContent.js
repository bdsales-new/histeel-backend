const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const HomeContent = require('../models/HomeContent');

const router = express.Router();

// Public — get the singleton home content doc (creates default if missing)
router.get('/', async (req, res) => {
  try {
    let content = await HomeContent.findOne({ key: 'home' });
    if (!content) {
      content = await HomeContent.create({ key: 'home' });
    }
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin — update the singleton
router.put('/', requireAdmin, async (req, res) => {
  try {
    const content = await HomeContent.findOneAndUpdate(
      { key: 'home' },
      req.body,
      { new: true, upsert: true, runValidators: true }
    );
    res.json(content);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data', error: err.message });
  }
});

module.exports = router;
