const User = require('../models/User');
const Course = require('../models/Course');
const Lesson = require('../models/Lesson');
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const Enrollment = require('../models/Enrollment');

// @desc    Lấy thống kê hệ thống (Admin)
// @route   GET /api/admin/stats
// @access  Private (Admin)
exports.getSystemStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalTeachers = await User.countDocuments({ role: 'teacher' });
    const totalCourses = await Course.countDocuments();
    const totalLessons = await Lesson.countDocuments();
    const totalAssignments = await Assignment.countDocuments();
    const totalSubmissions = await Submission.countDocuments();
    const totalEnrollments = await Enrollment.countDocuments();

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalStudents,
        totalTeachers,
        totalCourses,
        totalLessons,
        totalAssignments,
        totalSubmissions,
        totalEnrollments,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy thống kê: ' + error.message });
  }
};

// @desc    Lấy danh sách người dùng (Admin)
// @route   GET /api/admin/users
// @access  Private (Admin)
exports.getAllUsers = async (req, res) => {
  try {
    const { role, keyword } = req.query;
    let query = {};

    if (role && role !== 'all') {
      query.role = role;
    }
    if (keyword) {
      query.$or = [
        { name: { $regex: keyword, $options: 'i' } },
        { email: { $regex: keyword, $options: 'i' } },
      ];
    }

    const users = await User.find(query).select('-password').sort({ createdAt: -1 });

    res.json({ success: true, count: users.length, users });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi lấy danh sách người dùng: ' + error.message });
  }
};

// @desc    Khóa / Mở khóa tài khoản (Admin)
// @route   PUT /api/admin/users/:id/toggle-lock
// @access  Private (Admin)
exports.toggleLockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    }

    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Bạn không thể tự khóa tài khoản của chính mình' });
    }

    user.isLocked = !user.isLocked;
    await user.save();

    res.json({
      success: true,
      message: user.isLocked ? 'Đã khóa tài khoản thành công' : 'Đã mở khóa tài khoản thành công',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isLocked: user.isLocked,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi thay đổi trạng thái khóa: ' + error.message });
  }
};

// @desc    Thay đổi vai trò người dùng (Admin)
// @route   PUT /api/admin/users/:id/role
// @access  Private (Admin)
exports.changeUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!['admin', 'teacher', 'student'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Vai trò không hợp lệ' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    }

    if (user._id.toString() === req.user._id.toString() && role !== 'admin') {
      return res.status(400).json({ success: false, message: 'Bạn không thể tự giáng chức Admin của chính mình' });
    }

    user.role = role;
    await user.save();

    res.json({
      success: true,
      message: `Đã thay đổi quyền thành [${role}] thành công`,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi phân quyền: ' + error.message });
  }
};

// @desc    Xóa người dùng (Admin)
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin)
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    }

    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Không thể xóa chính tài khoản đang đăng nhập' });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Xóa người dùng thành công' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi xóa người dùng: ' + error.message });
  }
};
