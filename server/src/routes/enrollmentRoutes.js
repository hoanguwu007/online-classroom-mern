const express = require('express');
const router = express.Router();
const {
  enrollCourse,
  getMyEnrolledCourses,
  getCourseStudents,
} = require('../controllers/enrollmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/:courseId', protect, authorize('student'), enrollCourse);
router.get('/my-courses', protect, authorize('student'), getMyEnrolledCourses);
router.get('/course/:courseId/students', protect, authorize('teacher', 'admin'), getCourseStudents);

module.exports = router;
