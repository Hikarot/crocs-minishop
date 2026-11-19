const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  image: { type: String, required: true },
  link: { type: String, default: '/products' },
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true }
}, {
  timestamps: true
});

module.exports = mongoose.model('Banner', bannerSchema);
