const express = require('express');
const { requireAdmin } = require('../middleware/auth');

// Builds a standard set of REST routes for a simple content-type model.
// Public: GET list (sorted by `order`), GET single by slug.
// Admin (JWT required): POST create, PUT update by id, DELETE by id.
function buildCrudRouter(Model) {
  const router = express.Router();

  // Public — list all, sorted
  router.get('/', async (req, res) => {
    try {
      const items = await Model.find().sort({ order: 1, createdAt: -1 });
      res.json(items);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  });

  // Public — get one by slug (for detail pages)
  router.get('/:slug', async (req, res) => {
    try {
      const item = await Model.findOne({ slug: req.params.slug });
      if (!item) return res.status(404).json({ message: 'Not found' });
      res.json(item);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  });

  // Admin — create
  router.post('/', requireAdmin, async (req, res) => {
    try {
      const item = await Model.create(req.body);
      res.status(201).json(item);
    } catch (err) {
      res.status(400).json({ message: 'Invalid data', error: err.message });
    }
  });

  // Admin — update
  router.put('/:id', requireAdmin, async (req, res) => {
    try {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!item) return res.status(404).json({ message: 'Not found' });
      res.json(item);
    } catch (err) {
      res.status(400).json({ message: 'Invalid data', error: err.message });
    }
  });

  // Admin — delete
  router.delete('/:id', requireAdmin, async (req, res) => {
    try {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ message: 'Not found' });
      res.json({ message: 'Deleted' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  });

  return router;
}

module.exports = { buildCrudRouter };
