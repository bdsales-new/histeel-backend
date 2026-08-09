const mongoose = require('mongoose');

const WorkExampleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  content: { type: String, default: '' },
  image: { type: String, required: true },
  gallery: [{ type: String }],
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('WorkExample', WorkExampleSchema);
