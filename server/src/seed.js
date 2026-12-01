const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Course = require('./models/Course');
const Lesson = require('./models/Lesson');
const Assignment = require('./models/Assignment');
const Submission = require('./models/Submission');
const Enrollment = require('./models/Enrollment');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/online_classroom_db');
    console.log('[Seed] Đã kết nối MongoDB thành công');

    // Xóa dữ liệu cũ
    await User.deleteMany();
    await Course.deleteMany();
    await Lesson.deleteMany();
    await Assignment.deleteMany();
    await Submission.deleteMany();
    await Enrollment.deleteMany();
    console.log('[Seed] Đã dọn dẹp các collection cũ');

    // 1. Tạo Người dùng (Admin, Teacher, Student)
    const admin = await User.create({
      name: 'Quản trị viên Hệ thống',
      email: 'admin@classroom.edu.vn',
      password: '123456',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    });

    const teacher = await User.create({
      name: 'ThS. Nguyễn Văn A',
      email: 'teacher@classroom.edu.vn',
      password: '123456',
      role: 'teacher',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    });

    const studentVuHoangAnh = await User.create({
      name: 'Vũ Hoàng Anh',
      email: 'student@classroom.edu.vn',
      password: '123456',
      role: 'student',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    });

    const student2 = await User.create({
      name: 'Phạm La Chí Bảo',
      email: 'baopham@classroom.edu.vn',
      password: '123456',
      role: 'student',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    });

    console.log('[Seed] Đã tạo thành công 4 người dùng mẫu');

    // 2. Tạo Khóa học
    const course1 = await Course.create({
      title: 'Lập trình Web Nâng cao với MERN Stack',
      description: 'Khóa học cung cấp kiến thức toàn diện từ phát triển RESTful API với Node.js, Express, MongoDB đến xây dựng giao diện người dùng hiện đại với React.js, Tailwind CSS và Redux.',
      category: 'Công nghệ thông tin',
      level: 'Trung cấp',
      teacher: teacher._id,
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop',
      status: 'open',
    });

    const course2 = await Course.create({
      title: 'Cấu trúc Dữ liệu và Giải thuật với JavaScript',
      description: 'Làm chủ các cấu trúc dữ liệu quan trọng: Danh sách liên kết, Cây, Đồ thị và các thuật toán sắp xếp, tìm kiếm, quy hoạch động giúp tối ưu hóa hiệu năng ứng dụng.',
      category: 'Khoa học máy tính',
      level: 'Cơ bản',
      teacher: teacher._id,
      thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop',
      status: 'open',
    });

    const course3 = await Course.create({
      title: 'Thiết kế Giao diện Web Hiện đại (UI/UX) với Figma & Tailwind CSS',
      description: 'Học cách thiết kế hệ thống Design System, wireframe, prototype trên Figma và chuyển đổi thiết kế thành mã nguồn HTML/Tailwind CSS chuẩn responsive.',
      category: 'Thiết kế đồ họa',
      level: 'Cơ bản',
      teacher: teacher._id,
      thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=600&auto=format&fit=crop',
      status: 'open',
    });

    console.log('[Seed] Đã tạo 3 khóa học mẫu');

    // 3. Tạo Bài học cho Khóa học 1
    const lesson1 = await Lesson.create({
      course: course1._id,
      title: 'Bài 1: Tổng quan kiến trúc MERN Stack và Thiết lập môi trường',
      content: 'Trong bài học này, chúng ta tìm hiểu kiến trúc tổng thể của MERN Stack (MongoDB, Express, React, Node.js), nguyên lý hoạt động của Single Page Application (SPA), và cài đặt môi trường Node.js LTS, VS Code, Git.',
      videoUrl: 'https://www.youtube.com/watch?v=7CqJlxBYj-M',
      order: 1,
    });

    const lesson2 = await Lesson.create({
      course: course1._id,
      title: 'Bài 2: Thiết kế RESTful API với Express.js và MongoDB Mongoose',
      content: 'Nội dung chi tiết về định nghĩa các Model bằng Mongoose Schema, xây dựng các Controller xử lý CRUD và cấu hình Routes phân tầng chuẩn MVC.',
      videoUrl: 'https://www.youtube.com/watch?v=-0exw-9YJBo',
      order: 2,
    });

    const lesson3 = await Lesson.create({
      course: course1._id,
      title: 'Bài 3: Xác thực và Phân quyền với JSON Web Token (JWT)',
      content: 'Bảo mật ứng dụng Web sử dụng JWT và bcryptjs. Tạo middleware xác thực token, kiểm tra vai trò người dùng (Admin, Teacher, Student).',
      videoUrl: 'https://www.youtube.com/watch?v=mbsmsi7l3r4',
      order: 3,
    });

    const lesson4 = await Lesson.create({
      course: course1._id,
      title: 'Bài 4: Xây dựng Giao diện React.js với Hooks và Tailwind CSS',
      content: 'Tạo các component React, quản lý state bằng useState, useEffect, useContext. Tích hợp Axios gọi API từ backend và thiết kế UI responsive bằng Tailwind CSS.',
      videoUrl: 'https://www.youtube.com/watch?v=bMknfKXIFA8',
      order: 4,
    });

    console.log('[Seed] Đã tạo 4 bài học mẫu');

    // 4. Tạo Bài tập cho Khóa học 1
    const dueDate1 = new Date();
    dueDate1.setDate(dueDate1.getDate() + 7);

    const assignment1 = await Assignment.create({
      course: course1._id,
      teacher: teacher._id,
      title: 'Bài tập 1: Xây dựng Module Authentication & CRUD Khóa học',
      description: 'Yêu cầu: Sinh viên tự thiết kế các API Đăng ký, Đăng nhập sử dụng JWT. Tạo chức năng cho phép Giảng viên thêm, sửa, xóa khóa học và sinh viên xem danh sách khóa học. Nộp link github hoặc file nén mã nguồn.',
      dueDate: dueDate1,
      maxScore: 10,
    });

    const dueDate2 = new Date();
    dueDate2.setDate(dueDate2.getDate() + 14);

    const assignment2 = await Assignment.create({
      course: course1._id,
      teacher: teacher._id,
      title: 'Bài tập 2: Hoàn thiện tính năng Nộp bài và Chấm điểm',
      description: 'Xây dựng giao diện cho phép sinh viên upload file nộp bài tập và giảng viên chấm điểm cùng ghi nhận xét.',
      dueDate: dueDate2,
      maxScore: 10,
    });

    console.log('[Seed] Đã tạo 2 bài tập mẫu');

    // 5. Tạo Ghi danh (Enrollment) cho sinh viên Vũ Hoàng Anh
    await Enrollment.create({
      course: course1._id,
      student: studentVuHoangAnh._id,
      enrolledAt: new Date(),
      progress: 50,
    });

    await Enrollment.create({
      course: course2._id,
      student: studentVuHoangAnh._id,
      enrolledAt: new Date(),
      progress: 25,
    });

    await Enrollment.create({
      course: course1._id,
      student: student2._id,
      enrolledAt: new Date(),
      progress: 30,
    });

    console.log('[Seed] Đã tạo ghi danh khóa học');

    // 6. Tạo Bài nộp (Submission) và Chấm điểm mẫu
    await Submission.create({
      assignment: assignment1._id,
      student: studentVuHoangAnh._id,
      course: course1._id,
      submissionText: 'Em xin nộp bài tập 1. Mã nguồn hoàn chỉnh đã được đẩy lên GitHub tại https://github.com/hoanguwu007. Các chức năng Authentication và Course CRUD đã hoàn thành đầy đủ.',
      fileUrl: '',
      fileName: 'Baitap1_VuHoangAnh_1822040470.zip',
      score: 9.5,
      feedback: 'Bài làm rất tốt, code sạch đẹp chuẩn MVC, có xử lý lỗi và bảo mật JWT đầy đủ. Tiếp tục phát huy!',
      status: 'graded',
      submittedAt: new Date(Date.now() - 24 * 3600 * 1000),
      gradedAt: new Date(),
    });

    console.log('[Seed] Đã tạo bài nộp và chấm điểm mẫu');
    console.log('--------------------------------------------------');
    console.log(' KHỞI TẠO DỮ LIỆU MẪU THÀNH CÔNG RỰC RỠ!');
    console.log(' Tài khoản kiểm thử:');
    console.log(' 1. Admin:   admin@classroom.edu.vn   / 123456');
    console.log(' 2. Teacher: teacher@classroom.edu.vn / 123456');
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
