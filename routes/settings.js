const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const Settings = require('../models/Settings');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    let settings = await Settings.findOne({ key: 'settings' });
    if (!settings) {
      settings = await Settings.create({ key: 'settings' });
    }
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/', requireAdmin, async (req, res) => {
  try {
    const settings = await Settings.findOneAndUpdate(
      { key: 'settings' },
      req.body,
      { new: true, upsert: true, runValidators: true }
    );
    res.json(settings);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data', error: err.message });
  }
});

module.exports = router;
