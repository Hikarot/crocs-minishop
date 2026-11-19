const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const { autoSeedData } = require('./data/seed');

// Load biến môi trường
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/home', require('./routes/homeRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/banners', require('./routes/bannerRoutes'));
app.use('/api/blogs', require('./routes/blogRoutes'));
app.use('/api/bai_viet', require('./routes/blogRoutes')); // Hỗ trợ cả alias tiếng Việt

// API Catalog Root (Liệt kê danh sách API theo yêu cầu đề bài Lab 4)
app.get('/', (req, res) => {
  res.json({
    project: 'Crocs Vietnam MiniShop - REST API Backend (Lab 4 Full-stack)',
    version: '1.0.0',
    port: PORT,
    endpoints: {
      home: 'GET /api/home (3 banner mới nhất, sản phẩm mới, bán chạy, khuyến mãi, danh mục)',
      categories: [
        'GET /api/categories',
        'GET /api/categories/:slug'
      ],
      products: [
        'GET /api/products',
        'GET /api/products/:slug',
        'GET /api/products?search={keyword} (Mức Khá: Tìm kiếm)',
        'GET /api/products?categorySlug={slug}',
        'GET /api/products?sort={price-asc|price-desc|newest}'
      ],
      banners: [
        'GET /api/banners'
      ],
      blogs: [
        'GET /api/blogs (hoặc GET /api/bai_viet)',
        'GET /api/blogs/:slug (hoặc GET /api/bai_viet/:slug)'
      ]
    }
  });
});

// Khởi động server
const startServer = async () => {
  await connectDB();
  await autoSeedData();

  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`🚀 CROCS MINISHOP BACKEND SERVER ĐANG CHẠY CỔNG: ${PORT}`);
    console.log(`📡 URL API Root: http://localhost:${PORT}/`);
    console.log(`📡 URL API Home: http://localhost:${PORT}/api/home`);
    console.log(`📡 URL API Products: http://localhost:${PORT}/api/products`);
    console.log(`📡 URL API Search: http://localhost:${PORT}/api/products?search=cam`);
    console.log(`📡 URL API Categories: http://localhost:${PORT}/api/categories`);
    console.log(`📡 URL API Banners: http://localhost:${PORT}/api/banners`);
    console.log(`📡 URL API Blog: http://localhost:${PORT}/api/blogs`);
    console.log(`=======================================================`);
  });
};

startServer();
