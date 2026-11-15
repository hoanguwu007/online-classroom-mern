const Course = require('../models/Course');
const Lesson = require('../models/Lesson');
const Assignment = require('../models/Assignment');
const Enrollment = require('../models/Enrollment');

// @desc    Lấy danh sách khóa học (Hỗ trợ lọc & tìm kiếm)
// @route   GET /api/courses
// @access  Public
exports.getAllCourses = async (req, res) => {
  try {
    const { keyword, category, status } = req.query;
    let query = {};

    if (keyword) {
      query.title = { $regex: keyword, $options: 'i' };
    }
    if (category && category !== 'Tất cả') {
      query.category = category;
    }
    if (status) {
      query.status = status;
    } else {
      // Mặc định công khai chỉ hiện lớp đang mở trừ khi yêu cầu cụ thể
    }

    const courses = await Course.find(query)
      .populate('teacher', 'name email avatar')
      .sort({ createdAt: -1 });

    // Đếm số lượng sinh viên ghi danh và số bài học cho từng khóa
    const coursesWithStats = await Promise.all(
      courses.map(async (c) => {
        const studentCount = await Enrollment.countDocuments({ course: c._id });
        const lessonCount = await Lesson.countDocuments({ course: c._id });
        const assignmentCount = await Assignment.countDocuments({ course: c._id });
        return {
          ...c.toObject(),
          studentCount,
          lessonCount,
          assignmentCount,
        };
      })
    );

    res.json({ success: true, count: coursesWithStats.length, courses: coursesWithStats });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy danh sách khóa học: ' + error.message });
  }
};

// @desc    Lấy chi tiết khóa học theo ID
// @route   GET /api/courses/:id
// @access  Public / Private
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('teacher', 'name email avatar');
    if (!course) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy khóa học' });
    }

    const lessons = await Lesson.find({ course: course._id }).sort({ order: 1 });
    const assignments = await Assignment.find({ course: course._id }).sort({ dueDate: 1 });
    const studentCount = await Enrollment.countDocuments({ course: course._id });

    // Kiểm tra xem user hiện tại đã ghi danh chưa (nếu có token)
    let isEnrolled = false;
    if (req.user) {
      const enrollment = await Enrollment.findOne({ course: course._id, student: req.user._id });
      if (enrollment) isEnrolled = true;
    }

    res.json({
      success: true,
      course: {
        ...course.toObject(),
        studentCount,
        lessons,
        assignments,
        isEnrolled,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy chi tiết: ' + error.message });
  }
};

// @desc    Tạo khóa học mới (Teacher)
// @route   POST /api/courses
// @access  Private (Teacher, Admin)
exports.createCourse = async (req, res) => {
  try {
    const { title, description, category, level, thumbnail } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Vui lòng nhập tên và mô tả khóa học' });
    }

    const course = await Course.create({
      title,
      description,
      category: category || 'Công nghệ thông tin',
      level: level || 'Cơ bản',
      thumbnail: thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop',
      teacher: req.user._id,
      status: 'open',
    });

    res.status(201).json({
      success: true,
      message: 'Tạo khóa học thành công',
      course,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi tạo khóa học: ' + error.message });
  }
};

// @desc    Cập nhật khóa học
// @route   PUT /api/courses/:id
// @access  Private (Teacher sở hữu, Admin)
exports.updateCourse = async (req, res) => {
  try {
    let course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy khóa học' });
    }

    // Kiểm tra quyền: chỉ giáo viên tạo khóa học hoặc admin mới được sửa
    if (course.teacher.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Bạn không có quyền chỉnh sửa khóa học này' });
    }

    course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: 'Cập nhật khóa học thành công',
      course,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi cập nhật: ' + error.message });
  }
};

// @desc    Xóa khóa học
// @route   DELETE /api/courses/:id
// @access  Private (Teacher sở hữu, Admin)
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy khóa học' });
    }

    if (course.teacher.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Bạn không có quyền xóa khóa học này' });
    }

    // Xóa tất cả bài học, bài tập, ghi danh liên quan
    await Lesson.deleteMany({ course: course._id });
    await Assignment.deleteMany({ course: course._id });
    await Enrollment.deleteMany({ course: course._id });
    await Course.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Xóa khóa học và toàn bộ dữ liệu liên quan thành công',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi xóa khóa học: ' + error.message });
  }
};

// @desc    Lấy danh sách khóa học của Giảng viên đăng nhập
// @route   GET /api/courses/teacher/my-courses
// @access  Private (Teacher)
exports.getTeacherCourses = async (req, res) => {
  try {
    const courses = await Course.find({ teacher: req.user._id }).sort({ createdAt: -1 });

    const coursesWithStats = await Promise.all(
      courses.map(async (c) => {
        const studentCount = await Enrollment.countDocuments({ course: c._id });
        const lessonCount = await Lesson.countDocuments({ course: c._id });
        const assignmentCount = await Assignment.countDocuments({ course: c._id });
        return {
          ...c.toObject(),
          studentCount,
          lessonCount,
          assignmentCount,
        };
      })
    );

    res.json({ success: true, courses: coursesWithStats });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy danh sách lớp học: ' + error.message });
  }
};
