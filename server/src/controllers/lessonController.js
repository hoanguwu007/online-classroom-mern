const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

// @desc    Lấy tất cả bài học trong khóa
// @route   GET /api/lessons/course/:courseId
// @access  Public / Private
exports.getLessonsByCourse = async (req, res) => {
  try {
    const lessons = await Lesson.find({ course: req.params.courseId }).sort({ order: 1 });
    res.json({ success: true, count: lessons.length, lessons });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy danh sách bài học: ' + error.message });
  }
};

// @desc    Lấy chi tiết 1 bài học
// @route   GET /api/lessons/:id
// @access  Private
exports.getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy bài học' });
    }
    res.json({ success: true, lesson });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy chi tiết: ' + error.message });
  }
};

// @desc    Tạo bài học mới cho khóa học
// @route   POST /api/lessons
// @access  Private (Teacher, Admin)
exports.createLesson = async (req, res) => {
  try {
    const { courseId, title, content, videoUrl, order } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Khóa học không tồn tại' });
    }

    if (course.teacher.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Bạn không có quyền thêm bài học vào khóa này' });
    }

    let fileAttachment = '';
    let fileName = '';
    if (req.file) {
      fileAttachment = `/uploads/${req.file.filename}`;
      fileName = req.file.originalname;
    }

    const currentLessonsCount = await Lesson.countDocuments({ course: courseId });

    const lesson = await Lesson.create({
      course: courseId,
      title,
      content: content || '',
      videoUrl: videoUrl || '',
      fileAttachment,
      fileName,
      order: order || currentLessonsCount + 1,
    });

    res.status(201).json({
      success: true,
      message: 'Tạo bài học thành công',
      lesson,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi tạo bài học: ' + error.message });
  }
};

// @desc    Cập nhật bài học
// @route   PUT /api/lessons/:id
// @access  Private (Teacher, Admin)
exports.updateLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy bài học' });
    }

    const course = await Course.findById(lesson.course);
    if (course.teacher.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Không có quyền chỉnh sửa' });
    }

    lesson.title = req.body.title || lesson.title;
    lesson.content = req.body.content !== undefined ? req.body.content : lesson.content;
    lesson.videoUrl = req.body.videoUrl !== undefined ? req.body.videoUrl : lesson.videoUrl;
    if (req.body.order !== undefined) lesson.order = req.body.order;

    if (req.file) {
      lesson.fileAttachment = `/uploads/${req.file.filename}`;
      lesson.fileName = req.file.originalname;
    }

    await lesson.save();

    res.json({
      success: true,
      message: 'Cập nhật bài học thành công',
      lesson,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi cập nhật: ' + error.message });
  }
};

// @desc    Xóa bài học
// @route   DELETE /api/lessons/:id
// @access  Private (Teacher, Admin)
exports.deleteLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy bài học' });
    }

    const course = await Course.findById(lesson.course);
    if (course.teacher.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Không có quyền xóa bài học' });
    }

    await Lesson.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Xóa bài học thành công' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi xóa bài học: ' + error.message });
  }
};
