const Submission = require('../models/Submission');
const Assignment = require('../models/Assignment');
const Course = require('../models/Course');

// @desc    Nộp bài tập (Sinh viên)
// @route   POST /api/submissions
// @access  Private (Student)
exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId, submissionText } = req.body;

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Bài tập không tồn tại' });
    }

    let fileUrl = '';
    let fileName = '';
    if (req.file) {
      fileUrl = `/uploads/${req.file.filename}`;
      fileName = req.file.originalname;
    }

    if (!submissionText && !fileUrl) {
      return res.status(400).json({ success: false, message: 'Vui lòng nhập nội dung hoặc đính kèm tệp nộp bài' });
    }

    // Kiểm tra xem đã nộp trước đó chưa
    let submission = await Submission.findOne({
      assignment: assignmentId,
      student: req.user._id,
    });

    if (submission) {
      // Cập nhật bài nộp
      submission.submissionText = submissionText !== undefined ? submissionText : submission.submissionText;
      if (fileUrl) {
        submission.fileUrl = fileUrl;
        submission.fileName = fileName;
      }
      submission.submittedAt = Date.now();
      submission.status = 'submitted';
      await submission.save();

      return res.json({
        success: true,
        message: 'Cập nhật bài nộp thành công',
        submission,
      });
    }

    submission = await Submission.create({
      assignment: assignmentId,
      student: req.user._id,
      course: assignment.course,
      submissionText: submissionText || '',
      fileUrl,
      fileName,
      status: 'submitted',
      submittedAt: Date.now(),
    });

    res.status(201).json({
      success: true,
      message: 'Nộp bài tập thành công',
      submission,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi nộp bài: ' + error.message });
  }
};

// @desc    Lấy danh sách tất cả bài nộp của 1 bài tập (Giảng viên)
// @route   GET /api/submissions/assignment/:assignmentId
// @access  Private (Teacher, Admin)
exports.getSubmissionsByAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.assignmentId).populate('course');
    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Bài tập không tồn tại' });
    }

    // Kiểm tra quyền giảng viên
    if (assignment.teacher.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Bạn không có quyền xem bài nộp của lớp này' });
    }

    const submissions = await Submission.find({ assignment: req.params.assignmentId })
      .populate('student', 'name email avatar')
      .sort({ submittedAt: -1 });

    res.json({ success: true, count: submissions.length, submissions, assignment });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy danh sách bài nộp: ' + error.message });
  }
};

// @desc    Lấy bài nộp của chính mình cho 1 bài tập (Sinh viên)
// @route   GET /api/submissions/my/:assignmentId
// @access  Private (Student)
exports.getMySubmission = async (req, res) => {
  try {
    const submission = await Submission.findOne({
      assignment: req.params.assignmentId,
      student: req.user._id,
    });

    res.json({ success: true, submission });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy bài nộp: ' + error.message });
  }
};

// @desc    Chấm điểm bài nộp (Giảng viên)
// @route   PUT /api/submissions/:id/grade
// @access  Private (Teacher, Admin)
exports.gradeSubmission = async (req, res) => {
  try {
    const { score, feedback } = req.body;

    const submission = await Submission.findById(req.params.id).populate('assignment');
    if (!submission) {
      return res.status(404).json({ success: false, message: 'Bài nộp không tồn tại' });
    }

    const assignment = submission.assignment;
    if (assignment.teacher.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Bạn không có quyền chấm bài nộp này' });
    }

    const numericScore = Number(score);
    if (isNaN(numericScore) || numericScore < 0 || numericScore > assignment.maxScore) {
      return res.status(400).json({
        success: false,
        message: `Điểm số không hợp lệ (phải từ 0 đến ${assignment.maxScore})`,
      });
    }

    submission.score = numericScore;
    submission.feedback = feedback || '';
    submission.status = 'graded';
    submission.gradedAt = Date.now();

    await submission.save();

    res.json({
      success: true,
      message: 'Chấm điểm bài nộp thành công',
      submission,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi chấm điểm: ' + error.message });
  }
};
