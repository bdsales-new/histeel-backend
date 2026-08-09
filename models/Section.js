const mongoose = require('mongoose');

// A Section is one flexible content block that can be attached to any page
// via `pageKey`. Examples of pageKey:
//   "home"                      -> homepage, extra custom sections
//   "product:hi-steel-armor"    -> that product's detail page
//   "service:armor-steel"       -> that service's detail page
//   "industry:mining"           -> that industry's detail page
//   "certification:iso-..."     -> that certification's detail page
//   "work-example:custom-..."   -> that work example's detail page
//
// This lets the admin add/remove/reorder arbitrary text, image, gallery,
// and banner blocks on ANY page without needing new backend code each time.
const SectionSchema = new mongoose.Schema({
  pageKey: { type: String, required: true, index: true },
  type: {
    type: String,
    enum: ['textBlock', 'imageBanner', 'gallery', 'cta', 'textImage', 'stats'],
    required: true,
  },
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  body: { type: String, default: '' },
  image: { type: String, default: '' },       // used by imageBanner, textImage
  images: [{ type: String }],                  // used by gallery
  ctaText: { type: String, default: '' },       // used by cta
  ctaLink: { type: String, default: '' },       // used by cta
  stats: [{ label: String, value: String }],    // used by stats
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Section', SectionSchema);
