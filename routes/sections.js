const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const Section = require('../models/Section');

const router = express.Router();

// Public — list all sections for a given page, sorted by order
// GET /api/sections?pageKey=home
router.get('/', async (req, res) => {
  try {
    const { pageKey } = req.query;
    if (!pageKey) return res.status(400).json({ message: 'pageKey query param is required' });
    const sections = await Section.find({ pageKey }).sort({ order: 1, createdAt: 1 });
    res.json(sections);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin — create a section
router.post('/', requireAdmin, async (req, res) => {
  try {
    const section = await Section.create(req.body);
    res.status(201).json(section);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data', error: err.message });
  }
});

// Admin — update a section
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const section = await Section.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!section) return res.status(404).json({ message: 'Not found' });
    res.json(section);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data', error: err.message });
  }
});

// Admin — delete a section
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const section = await Section.findByIdAndDelete(req.params.id);
    if (!section) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin — reorder: pass an array of { id, order }
router.put('/', requireAdmin, async (req, res) => {
  try {
    const { updates } = req.body; // [{ id, order }, ...]
    if (!Array.isArray(updates)) return res.status(400).json({ message: 'updates array required' });
    await Promise.all(
      updates.map((u) => Section.findByIdAndUpdate(u.id, { order: u.order }))
    );
    res.json({ message: 'Reordered' });
  } catch (err) {
    res.status(400).json({ message: 'Invalid data', error: err.message });
  }
});

module.exports = router;
