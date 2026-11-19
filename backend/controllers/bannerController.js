const Banner = require('../models/Banner');
const { banners } = require('../data/seedData');
const { isDbConnected } = require('../config/db');

// @desc    Lấy danh sách Banners đang hoạt động
// @route   GET /api/banners
exports.getBanners = async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await Banner.find({ active: true }).sort({ order: 1 });
      return res.json({ success: true, count: data.length, data });
    }
    const data = banners.filter(b => b.active).sort((a, b) => a.order - b.order);
    return res.json({ success: true, count: data.length, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
