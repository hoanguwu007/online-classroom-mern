const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { seedIfEmpty } = require('./config/seedData');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/lessons', require('./routes/lessonRoutes'));
app.use('/api/assignments', require('./routes/assignmentRoutes'));
app.use('/api/submissions', require('./routes/submissionRoutes'));
app.use('/api/enrollments', require('./routes/enrollmentRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Chào mừng bạn đến với API Hệ thống Lớp học Trực tuyến (Online Classroom)',
    authors: [
      'Vũ Hoàng Anh - MSSV: 1822040470',
      'Phạm La Chí Bảo - MSSV: 1822040364',
    ],
    version: '1.0.0',
    status: 'Running',
  });
});

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Đường dẫn không tồn tại: ${req.originalUrl}`,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Lỗi hệ thống:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Lỗi máy chủ nội bộ',
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  await seedIfEmpty();

  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(` Máy chủ Online Classroom đang chạy trên cổng ${PORT}`);
    console.log(` API Endpoint: http://localhost:${PORT}/api`);
    console.log(` Nhóm thực hiện: Vũ Hoàng Anh (1822040470) & Phạm La Chí Bảo (1822040364)`);
    console.log(`=======================================================`);
  });
};

startServer();
