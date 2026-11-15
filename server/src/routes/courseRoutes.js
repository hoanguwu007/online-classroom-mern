const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getTeacherCourses,
} = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Middleware optional auth để nhận diện user nếu có token (dành cho getCourseById)
const optionalAuth = async (req, res, next) => {
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'supersecret_jwt_key_classroom_2026_dntu'
      );
      req.user = await User.findById(decoded.id).select('-password');
    } catch (err) {
      // Bỏ qua lỗi nếu token sai khi chỉ xem công khai
    }
  }
  next();
};

router.get('/', getAllCourses);
router.get('/teacher/my-courses', protect, authorize('teacher', 'admin'), getTeacherCourses);
router.get('/:id', optionalAuth, getCourseById);
router.post('/', protect, authorize('teacher', 'admin'), createCourse);
router.put('/:id', protect, authorize('teacher', 'admin'), updateCourse);
router.delete('/:id', protect, authorize('teacher', 'admin'), deleteCourse);

module.exports = router;
