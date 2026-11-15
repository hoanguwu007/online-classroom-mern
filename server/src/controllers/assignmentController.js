const Assignment = require('../models/Assignment');
const Course = require('../models/Course');
const Submission = require('../models/Submission');

// @desc    Lấy danh sách bài tập theo khóa học
// @route   GET /api/assignments/course/:courseId
// @access  Public / Private
exports.getAssignmentsByCourse = async (req, res) => {
  try {
    const assignments = await Assignment.find({ course: req.params.courseId }).sort({ dueDate: 1 });
    
    // Nếu là sinh viên, kiểm tra xem đã nộp bài chưa
    let assignmentsWithStatus = assignments;
    if (req.user && req.user.role === 'student') {
      assignmentsWithStatus = await Promise.all(
        assignments.map(async (a) => {
          const sub = await Submission.findOne({ assignment: a._id, student: req.user._id });
          return {
            ...a.toObject(),
            submission: sub || null,
          };
        })
      );
    }

    res.json({ success: true, count: assignmentsWithStatus.length, assignments: assignmentsWithStatus });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy danh sách bài tập: ' + error.message });
  }
};

// @desc    Lấy chi tiết 1 bài tập
// @route   GET /api/assignments/:id
// @access  Private
exports.getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id)
      .populate('teacher', 'name email')
      .populate('course', 'title');
    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy bài tập' });
    }

    let mySubmission = null;
    if (req.user && req.user.role === 'student') {
      mySubmission = await Submission.findOne({ assignment: assignment._id, student: req.user._id });
    }

    res.json({ success: true, assignment, mySubmission });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy chi tiết: ' + error.message });
  }
};

// @desc    Tạo bài tập mới
// @route   POST /api/assignments
// @access  Private (Teacher, Admin)
exports.createAssignment = async (req, res) => {
  try {
    const { courseId, title, description, dueDate, maxScore } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Khóa học không tồn tại' });
    }

    if (course.teacher.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Bạn không có quyền tạo bài tập cho khóa học này' });
    }

    let fileAttachment = '';
    if (req.file) {
      fileAttachment = `/uploads/${req.file.filename}`;
    }

    const assignment = await Assignment.create({
      course: courseId,
      teacher: req.user._id,
      title,
      description,
      dueDate: new Date(dueDate),
      maxScore: Number(maxScore) || 10,
      fileAttachment,
    });

    res.status(201).json({
      success: true,
      message: 'Tạo bài tập thành công',
      assignment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi tạo bài tập: ' + error.message });
  }
};

// @desc    Cập nhật bài tập
// @route   PUT /api/assignments/:id
// @access  Private (Teacher, Admin)
exports.updateAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy bài tập' });
    }

    if (assignment.teacher.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Không có quyền chỉnh sửa' });
    }

    assignment.title = req.body.title || assignment.title;
    assignment.description = req.body.description || assignment.description;
    if (req.body.dueDate) assignment.dueDate = new Date(req.body.dueDate);
    if (req.body.maxScore) assignment.maxScore = Number(req.body.maxScore);

    if (req.file) {
      assignment.fileAttachment = `/uploads/${req.file.filename}`;
    }

    await assignment.save();

    res.json({
      success: true,
      message: 'Cập nhật bài tập thành công',
      assignment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi cập nhật: ' + error.message });
  }
};

// @desc    Xóa bài tập
// @route   DELETE /api/assignments/:id
// @access  Private (Teacher, Admin)
exports.deleteAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy bài tập' });
    }

    if (assignment.teacher.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Không có quyền xóa' });
    }

    await Submission.deleteMany({ assignment: assignment._id });
    await Assignment.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Xóa bài tập thành công' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi xóa bài tập: ' + error.message });
  }
};
