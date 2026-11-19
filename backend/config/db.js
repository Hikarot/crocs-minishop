const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/crocs_minishop';
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000
    });
    isConnected = true;
    console.log(`✅ Kết nối MongoDB thành công: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isConnected = false;
    console.log(`⚠️ Chưa kết nối được MongoDB (${error.message}).`);
    console.log(`ℹ️ Backend đang tự động kích hoạt chế độ Dữ liệu Bộ Nhớ Mẫu (In-Memory Fallback) để API luôn hoạt động 100%!`);
    return false;
  }
};

const isDbConnected = () => isConnected;

module.exports = { connectDB, isDbConnected };
