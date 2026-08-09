const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

const router = express.Router();

// Admin — upload a single image, returns the Cloudinary URL
router.post('/', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  res.json({ url: req.file.path });
});

module.exports = router;
