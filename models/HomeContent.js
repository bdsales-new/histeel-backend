const mongoose = require('mongoose');

// Singleton document — always fetched/updated by { key: 'home' }
const HomeContentSchema = new mongoose.Schema({
  key: { type: String, default: 'home', unique: true },

  heroTitle: { type: String, default: 'HI STEEL' },
  heroSubtitle: { type: String, default: '' },
  heroImage: { type: String, default: '' },
  heroCtaText: { type: String, default: 'GET A FREE QUOTE' },

  aboutParagraph1: { type: String, default: '' },
  aboutParagraph2: { type: String, default: '' },
  whyWeAreBullets: [{ type: String }],
  expertiseTitle: { type: String, default: 'Our Expertise' },
  expertiseText: { type: String, default: '' },

  industriesBannerHeading: { type: String, default: 'INDUSTRIES SERVED' },
  industriesBannerSubheading: { type: String, default: '' },
  industriesBannerText: { type: String, default: '' },
  industriesBannerImage: { type: String, default: '' },

  commitmentText: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('HomeContent', HomeContentSchema);
