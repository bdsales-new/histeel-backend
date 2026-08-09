const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const Enquiry = require('../models/Enquiry');

const router = express.Router();

// Public — submit the "Request a Quote" form
router.post('/', async (req, res) => {
  try {
    const enquiry = await Enquiry.create(req.body);
    res.status(201).json({ message: 'Enquiry submitted', enquiry });
  } catch (err) {
    res.status(400).json({ message: 'Invalid data', error: err.message });
  }
});

// Admin — list all enquiries, newest first
router.get('/', requireAdmin, async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin — update status (new / contacted / closed)
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!enquiry) return res.status(404).json({ message: 'Not found' });
    res.json(enquiry);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data', error: err.message });
  }
});

// Admin — delete
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
