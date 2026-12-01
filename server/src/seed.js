const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Course = require('./models/Course');
const Lesson = require('./models/Lesson');
const Assignment = require('./models/Assignment');
const Submission = require('./models/Submission');
const Enrollment = require('./models/Enrollment');
const { insertSampleData } = require('./config/seedData');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/online_classroom_db');
    console.log('[Seed] Đã kết nối MongoDB thành công');

    // Xóa dữ liệu cũ để khôi phục về dữ liệu mẫu ban đầu
    await Promise.all([
      User.deleteMany(),
      Course.deleteMany(),
      Lesson.deleteMany(),
      Assignment.deleteMany(),
      Submission.deleteMany(),
      Enrollment.deleteMany(),
    ]);
    console.log('[Seed] Đã dọn dẹp các collection cũ');

    await insertSampleData();

    console.log('--------------------------------------------------');
    console.log(' KHỞI TẠO DỮ LIỆU MẪU THÀNH CÔNG!');
    console.log(' Tài khoản kiểm thử:');
    console.log(' 1. Admin:     admin@classroom.edu.vn   / 123456');
    console.log(' 2. Teacher:   teacher@classroom.edu.vn / 123456');
    console.log(' 3. Student 1: student@classroom.edu.vn / 123456 (Vũ Hoàng Anh - 1822040470)');
    console.log(' 4. Student 2: baopham@classroom.edu.vn / 123456 (Phạm La Chí Bảo - 1822040364)');
    console.log('--------------------------------------------------');

    process.exit(0);
  } catch (error) {
    console.error('[Seed Error] Thất bại:', error);
    process.exit(1);
  }
};

seedData();
