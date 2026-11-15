const express = require('express');
const router = express.Router();
const {
  submitAssignment,
  getSubmissionsByAssignment,
  getMySubmission,
  gradeSubmission,
} = require('../controllers/submissionController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/', protect, authorize('student'), upload.single('file'), submitAssignment);
router.get('/assignment/:assignmentId', protect, authorize('teacher', 'admin'), getSubmissionsByAssignment);
router.get('/my/:assignmentId', protect, authorize('student'), getMySubmission);
router.put('/:id/grade', protect, authorize('teacher', 'admin'), gradeSubmission);

module.exports = router;
