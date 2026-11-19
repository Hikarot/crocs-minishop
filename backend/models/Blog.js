const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  summary: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String, required: true },
  author: { type: String, default: 'Crocs Team' },
  readTime: { type: String, default: '5 phút đọc' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Blog', blogSchema);
