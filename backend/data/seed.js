const Category = require('../models/Category');
const Product = require('../models/Product');
const Banner = require('../models/Banner');
const Blog = require('../models/Blog');
const { categories, products, banners, blogs } = require('./seedData');
const { isDbConnected } = require('../config/db');

const autoSeedData = async () => {
  if (!isDbConnected()) {
    console.log('ℹ️ Auto-seed: MongoDB chưa kết nối, sử dụng mảng dữ liệu seedData trong RAM.');
    return;
  }

  try {
    // 1. Seed Categories nếu rỗng
    const catCount = await Category.countDocuments();
    if (catCount === 0) {
      await Category.insertMany(categories);
      console.log('✅ Auto-seed: Đã tự động nạp 4 danh mục Categories vào MongoDB.');
    }

    // 2. Seed Products nếu rỗng
    const prodCount = await Product.countDocuments();
    if (prodCount === 0) {
      await Product.insertMany(products);
      console.log('✅ Auto-seed: Đã tự động nạp 12 sản phẩm Products vào MongoDB.');
    }

    // 3. Seed Banners nếu rỗng
    const bannerCount = await Banner.countDocuments();
    if (bannerCount === 0) {
      await Banner.insertMany(banners);
      console.log('✅ Auto-seed: Đã tự động nạp 3 banner Banners vào MongoDB.');
    }

    // 4. Seed Blogs nếu rỗng
    const blogCount = await Blog.countDocuments();
    if (blogCount === 0) {
      await Blog.insertMany(blogs);
      console.log('✅ Auto-seed: Đã tự động nạp 3 bài viết Blogs vào MongoDB.');
    }
  } catch (error) {
    console.error('⚠️ Lỗi khi auto-seed dữ liệu:', error.message);
  }
};

module.exports = { autoSeedData };
