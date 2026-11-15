const express = require('express');
const router = express.Router();
const {
  getLessonsByCourse,
  getLessonById,
  createLesson,
  updateLesson,
  deleteLesson,
} = require('../controllers/lessonController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/course/:courseId', getLessonsByCourse);
router.get('/:id', protect, getLessonById);
router.post('/', protect, authorize('teacher', 'admin'), upload.single('file'), createLesson);
router.put('/:id', protect, authorize('teacher', 'admin'), upload.single('file'), updateLesson);
router.delete('/:id', protect, authorize('teacher', 'admin'), deleteLesson);

module.exports = router;
