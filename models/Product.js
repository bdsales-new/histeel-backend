const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, enum: ['wear-resistant', 'structural', 'featured'], default: 'featured' },
  shortDescription: { type: String, required: true }, // shown on the homepage card
  content: { type: String, default: '' }, // full detail-page body (rich text / paragraphs)
  image: { type: String, required: true }, // card image
  gallery: [{ type: String }], // extra images shown on detail page
  grades: [{ type: String }], // e.g. ["ROCKSTAR 400", "ROCKSTAR 450"] for grade-list products
  specSheetUrl: { type: String, default: '' },
  order: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
