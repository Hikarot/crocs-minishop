const Blog = require('../models/Blog');
const { blogs } = require('../data/seedData');
const { isDbConnected } = require('../config/db');

// @desc    Lấy danh sách tất cả bài viết Blog
// @route   GET /api/blogs (hoặc /api/bai_viet)
exports.getBlogs = async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await Blog.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: data.length, data });
    }
    return res.json({ success: true, count: blogs.length, data: blogs });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Lấy chi tiết 1 bài viết theo Slug
// @route   GET /api/blogs/:slug
exports.getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    if (isDbConnected()) {
      const blog = await Blog.findOne({ slug });
      if (!blog) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy bài viết' });
      }
      return res.json({ success: true, data: blog });
    }
    const blog = blogs.find(b => b.slug === slug);
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy bài viết' });
    }
    return res.json({ success: true, data: blog });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
