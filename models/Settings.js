const mongoose = require('mongoose');

const SettingsSchema = new mongoose.Schema({
  key: { type: String, default: 'settings', unique: true },
  logo: { type: String, default: '' },
  favicon: { type: String, default: '' },
  phone: { type: String, default: '' },
  email: { type: String, default: '' },
  address: { type: String, default: '' },
  whatsapp: { type: String, default: '' },
  socialLinks: {
    linkedin: { type: String, default: '' },
    facebook: { type: String, default: '' },
    twitter: { type: String, default: '' },
  },
}, { timestamps: true });

module.exports = mongoose.model('Settings', SettingsSchema);
