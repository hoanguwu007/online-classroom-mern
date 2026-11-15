const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const Lesson = require('../models/Lesson');
const Assignment = require('../models/Assignment');

// @desc    Ghi danh vào khóa học
// @route   POST /api/enrollments/:courseId
// @access  Private (Student)
exports.enrollCourse = async (req, res) => {
  try {
    const courseId = req.params.courseId;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Khóa học không tồn tại' });
    }

    if (course.status !== 'open') {
      return res.status(400).json({ success: false, message: 'Khóa học hiện đang đóng ghi danh' });
    }

    const existingEnrollment = await Enrollment.findOne({
      course: courseId,
      student: req.user._id,
    });

    if (existingEnrollment) {
      return res.status(400).json({ success: false, message: 'Bạn đã ghi danh vào khóa học này rồi' });
    }

    const enrollment = await Enrollment.create({
      course: courseId,
      student: req.user._id,
      enrolledAt: Date.now(),
      progress: 0,
    });

    res.status(201).json({
      success: true,
      message: 'Ghi danh khóa học thành công!',
      enrollment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi ghi danh: ' + error.message });
  }
};

// @desc    Lấy danh sách các khóa học sinh viên đã ghi danh
// @route   GET /api/enrollments/my-courses
// @access  Private (Student)
exports.getMyEnrolledCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id })
      .populate({
        path: 'course',
        populate: { path: 'teacher', select: 'name email avatar' },
      })
      .sort({ enrolledAt: -1 });

    const enrolledCourses = await Promise.all(
      enrollments.map(async (e) => {
        if (!e.course) return null;
        const lessonCount = await Lesson.countDocuments({ course: e.course._id });
        const assignmentCount = await Assignment.countDocuments({ course: e.course._id });
        return {
          enrollmentId: e._id,
          enrolledAt: e.enrolledAt,
          progress: e.progress,
          course: {
            ...e.course.toObject(),
            lessonCount,
            assignmentCount,
          },
        };
      })
    );

    const filtered = enrolledCourses.filter(Boolean);

    res.json({ success: true, count: filtered.length, enrollments: filtered });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy danh sách khóa học đã ghi danh: ' + error.message });
  }
};

// @desc    Lấy danh sách sinh viên ghi danh trong 1 khóa học (Giảng viên, Admin)
// @route   GET /api/enrollments/course/:courseId/students
// @access  Private (Teacher, Admin)
exports.getCourseStudents = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Khóa học không tồn tại' });
    }

    if (course.teacher.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Bạn không có quyền xem danh sách sinh viên lớp này' });
    }

    const enrollments = await Enrollment.find({ course: req.params.courseId })
      .populate('student', 'name email avatar createdAt isLocked')
      .sort({ enrolledAt: -1 });

    res.json({
      success: true,
      count: enrollments.length,
      students: enrollments.map((e) => ({
        enrollmentId: e._id,
        enrolledAt: e.enrolledAt,
        student: e.student,
      })),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy danh sách sinh viên: ' + error.message });
  }
};
