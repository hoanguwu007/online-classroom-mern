const express = require('express');
const router = express.Router();
const {
  getAssignmentsByCourse,
  getAssignmentById,
  createAssignment,
  updateAssignment,
  deleteAssignment,
} = require('../controllers/assignmentController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/course/:courseId', protect, getAssignmentsByCourse);
router.get('/:id', protect, getAssignmentById);
router.post('/', protect, authorize('teacher', 'admin'), upload.single('file'), createAssignment);
router.put('/:id', protect, authorize('teacher', 'admin'), upload.single('file'), updateAssignment);
router.delete('/:id', protect, authorize('teacher', 'admin'), deleteAssignment);

module.exports = router;
