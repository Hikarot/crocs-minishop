const Category = require('../models/Category');
const { categories } = require('../data/seedData');
const { isDbConnected } = require('../config/db');

// @desc    Lấy danh sách tất cả danh mục
// @route   GET /api/categories
exports.getCategories = async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await Category.find().sort({ order: 1 });
      return res.json({ success: true, count: data.length, data });
    }
    // Fallback in-memory
    const data = [...categories].sort((a, b) => a.order - b.order);
    return res.json({ success: true, count: data.length, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Lấy chi tiết danh mục theo Slug
// @route   GET /api/categories/:slug
exports.getCategoryBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    if (isDbConnected()) {
      const category = await Category.findOne({ slug });
      if (!category) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy danh mục' });
      }
      return res.json({ success: true, data: category });
    }
    // Fallback in-memory
    const category = categories.find(c => c.slug === slug);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy danh mục' });
    }
    return res.json({ success: true, data: category });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
