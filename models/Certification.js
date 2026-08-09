const mongoose = require('mongoose');

const CertificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true }, // shown on the badge card
  detail: { type: String, default: '' }, // shown on the badge card, small print
  content: { type: String, default: '' }, // full detail-page body
  image: { type: String, default: '' },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Certification', CertificationSchema);
