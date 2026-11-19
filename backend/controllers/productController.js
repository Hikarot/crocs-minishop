const Product = require('../models/Product');
const { products } = require('../data/seedData');
const { isDbConnected } = require('../config/db');

// @desc    Lấy danh sách sản phẩm (hỗ trợ search, category, sort, limit)
// @route   GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const { search, categorySlug, categoryId, sort, hot, isNew, promo, limit } = req.query;

    if (isDbConnected()) {
      let query = {};

      // 1. Tìm kiếm theo tên (Mức Khá: /api/products?search=...)
      if (search) {
        query.name = { $regex: search.trim(), $options: 'i' };
      }

      // 2. Lọc theo danh mục slug hoặc id
      if (categorySlug && categorySlug !== 'tat-ca') {
        query.categorySlug = categorySlug;
      }
      if (categoryId && Number(categoryId) !== 0) {
        query.categoryId = Number(categoryId);
      }

      // 3. Lọc theo trạng thái
      if (hot === 'true') query.hot = true;
      if (isNew === 'true') query.isNew = true;
      if (promo === 'true') {
        query.$or = [{ isPromo: true }, { discountPercent: { $gte: 20 } }];
      }

      // 4. Sắp xếp
      let sortOptions = { id: 1 };
      if (sort === 'price-asc') sortOptions = { price: 1 };
      if (sort === 'price-desc') sortOptions = { price: -1 };
      if (sort === 'newest') sortOptions = { isNew: -1, id: -1 };

      let q = Product.find(query).sort(sortOptions);
      if (limit) q = q.limit(Number(limit));

      const data = await q;
      return res.json({ success: true, count: data.length, data });
    }

    // Fallback in-memory
    let result = [...products];

    if (search) {
      const kw = search.trim().toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(kw));
    }

    if (categorySlug && categorySlug !== 'tat-ca') {
      result = result.filter(p => p.categorySlug === categorySlug);
    }
    if (categoryId && Number(categoryId) !== 0) {
      result = result.filter(p => p.categoryId === Number(categoryId));
    }

    if (hot === 'true') result = result.filter(p => p.hot);
    if (isNew === 'true') result = result.filter(p => p.isNew);
    if (promo === 'true') result = result.filter(p => p.isPromo || p.discountPercent >= 20);

    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sort === 'newest') result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.id - a.id);

    if (limit) result = result.slice(0, Number(limit));

    return res.json({ success: true, count: result.length, data: result });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Lấy chi tiết 1 sản phẩm theo Slug (hoặc ID)
// @route   GET /api/products/:slug
exports.getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    if (isDbConnected()) {
      // Tìm theo slug, hoặc theo id nếu slug là số
      let product = await Product.findOne({ slug });
      if (!product && !isNaN(slug)) {
        product = await Product.findOne({ id: Number(slug) });
      }
      if (!product) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm' });
      }
      return res.json({ success: true, data: product });
    }

    // Fallback in-memory
    let product = products.find(p => p.slug === slug);
    if (!product && !isNaN(slug)) {
      product = products.find(p => p.id === Number(slug));
    }
    if (!product) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm' });
    }
    return res.json({ success: true, data: product });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
