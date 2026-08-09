const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, enum: ['defence', 'mining', 'engineering'], required: true },
  shortDescription: { type: String, required: true },
  content: { type: String, default: '' },
  image: { type: String, required: true },
  gallery: [{ type: String }],
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Service', ServiceSchema);
