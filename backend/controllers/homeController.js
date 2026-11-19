const Banner = require('../models/Banner');
const Product = require('../models/Product');
const Category = require('../models/Category');
const { banners, products, categories } = require('../data/seedData');
const { isDbConnected } = require('../config/db');

// @desc    API Bổ sung dành riêng cho Trang Chủ (*)
// @route   GET /api/home
// @return  { banners (3 mới nhất), newProducts, hotProducts, promoProducts, categories }
exports.getHomeData = async (req, res) => {
  try {
    if (isDbConnected()) {
      // 1. 3 banner mới nhất
      const topBanners = await Banner.find({ active: true }).sort({ order: 1 }).limit(3);

      // 2. Sản phẩm mới
      const newProducts = await Product.find({ isNew: true }).sort({ id: -1 }).limit(6);

      // 3. Sản phẩm bán chạy (hot)
      const hotProducts = await Product.find({ hot: true }).sort({ stock: 1 }).limit(6);

      // 4. Sản phẩm khuyến mãi
      const promoProducts = await Product.find({
        $or: [{ isPromo: true }, { discountPercent: { $gte: 20 } }]
      }).sort({ discountPercent: -1 }).limit(6);

      // 5. Danh mục
      const allCategories = await Category.find().sort({ order: 1 });

      return res.json({
        success: true,
        data: {
          banners: topBanners,
          newProducts,
          hotProducts,
          promoProducts,
          categories: allCategories
        }
      });
    }

    // Fallback in-memory
    const topBanners = banners.filter(b => b.active).slice(0, 3);
    const newProducts = products.filter(p => p.isNew).slice(0, 6);
    const hotProducts = products.filter(p => p.hot).slice(0, 6);
    const promoProducts = products.filter(p => p.isPromo || p.discountPercent >= 20).slice(0, 6);

    return res.json({
      success: true,
      data: {
        banners: topBanners,
        newProducts,
        hotProducts,
        promoProducts,
        categories
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
