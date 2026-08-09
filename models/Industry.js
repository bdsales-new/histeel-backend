const mongoose = require('mongoose');

const IndustrySchema = new mongoose.Schema({
  title: { type: String, required: true }, // e.g. "Military & Defense"
  slug: { type: String, required: true, unique: true }, // e.g. "military-defense"
  shortDescription: { type: String, required: true },
  content: { type: String, default: '' },
  image: { type: String, required: true },
  gallery: [{ type: String }],
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Industry', IndustrySchema);
