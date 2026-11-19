const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  categoryId: { type: Number, required: true },
  categorySlug: { type: String, default: 'classic-clog' },
  price: { type: Number, required: true },
  oldPrice: { type: Number, default: 0 },
  image: { type: String, required: true },
  hot: { type: Boolean, default: false },
  stock: { type: Number, default: 10 },
  isNew: { type: Boolean, default: false },
  discountPercent: { type: Number, default: 0 },
  isPromo: { type: Boolean, default: false },
  description: { type: String, default: 'Chất liệu nhựa Croslite™ độc quyền siêu nhẹ, đàn hồi và êm ái.' }
}, {
  timestamps: true,
  suppressReservedKeysWarning: true
});

module.exports = mongoose.model('Product', productSchema);
