const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/online_classroom_db');
    console.log(`[MongoDB] Kết nối thành công tới máy chủ: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[MongoDB] Lỗi kết nối: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
