import React, { useState, useEffect } from 'react';
import API from '../services/api';
import {
  Users,
  GraduationCap,
  BookOpen,
  FileCheck,
  ShieldAlert,
  Lock,
  Unlock,
  Trash2,
  CheckCircle,
  AlertCircle,
  Search,
} from 'lucide-react';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [userKeyword, setUserKeyword] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [courseCategoryFilter, setCourseCategoryFilter] = useState('Tất cả');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAdminData();
  }, [roleFilter, courseCategoryFilter]);

  const fetchAdminData = async () => {
    try {
      const courseUrl =
        courseCategoryFilter && courseCategoryFilter !== 'Tất cả'
          ? `/courses?category=${encodeURIComponent(courseCategoryFilter)}`
          : '/courses';
      const [resStats, resUsers, resCourses] = await Promise.all([
        API.get('/admin/stats'),
        API.get(`/admin/users?role=${roleFilter}&keyword=${encodeURIComponent(userKeyword)}`),
        API.get(courseUrl),
      ]);

      if (resStats.data.success) setStats(resStats.data.stats);
      if (resUsers.data.success) setUsers(resUsers.data.users);
      if (resCourses.data.success) setCourses(resCourses.data.courses);
    } catch (err) {
      console.error(err);
      setError('Lỗi khi tải dữ liệu quản trị');
    }
  };

  const handleSearchUsers = (e) => {
    e.preventDefault();
    fetchAdminData();
  };

  const handleToggleLock = async (userId) => {
    try {
      const res = await API.put(`/admin/users/${userId}/toggle-lock`);
      if (res.data.success) {
        setMessage(res.data.message);
        fetchAdminData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi thao tác khóa tài khoản');
    }
  };

  const handleChangeRole = async (userId, newRole) => {
    try {
      const res = await API.put(`/admin/users/${userId}/role`, { role: newRole });
      if (res.data.success) {
        setMessage(res.data.message);
        fetchAdminData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi cập nhật vai trò');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa người dùng này?')) return;
    try {
      const res = await API.delete(`/admin/users/${userId}`);
      if (res.data.success) {
        setMessage('Xóa người dùng thành công');
        fetchAdminData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi xóa người dùng');
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa khóa học này trên toàn hệ thống?')) return;
    try {
      const res = await API.delete(`/courses/${courseId}`);
      if (res.data.success) {
        setMessage('Xóa khóa học thành công');
        fetchAdminData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi xóa khóa học');
    }
  };

  const handleToggleCourseStatus = async (course) => {
    const newStatus = course.status === 'open' ? 'closed' : 'open';
    try {
      const res = await API.put(`/courses/${course._id}`, { status: newStatus });
      if (res.data.success) {
        setMessage(
          newStatus === 'open' ? 'Đã mở lại khóa học thành công' : 'Đã đóng khóa học thành công'
        );
        fetchAdminData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi cập nhật trạng thái khóa học');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 flex items-center space-x-2.5">
          <ShieldAlert className="h-7 w-7 text-rose-600" />
          <span>Bảng Quản trị Hệ thống (Admin Panel)</span>
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Giám sát hoạt động, quản lý người dùng, phân quyền và kiểm soát toàn bộ khóa học trên nền tảng.
        </p>
      </div>

      {/* Messages */}
      {message && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 shrink-0" />
          <span>{message}</span>
        </div>
      )}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center space-x-2">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Stats Cards Grid */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex items-center space-x-4">
            <div className="p-3 bg-teal-50 text-teal-700 rounded-2xl">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-500">Tổng Người dùng</p>
              <h3 className="text-2xl font-extrabold text-stone-900">{stats.totalUsers}</h3>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex items-center space-x-4">
            <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-500">Sinh viên</p>
              <h3 className="text-2xl font-extrabold text-stone-900">{stats.totalStudents}</h3>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex items-center space-x-4">
            <div className="p-3 bg-amber-50 text-amber-700 rounded-2xl">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-500">Tổng Khóa học</p>
              <h3 className="text-2xl font-extrabold text-stone-900">{stats.totalCourses}</h3>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs flex items-center space-x-4">
            <div className="p-3 bg-rose-50 text-rose-700 rounded-2xl">
              <FileCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-500">Tổng Bài nộp</p>
              <h3 className="text-2xl font-extrabold text-stone-900">{stats.totalSubmissions}</h3>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 1: USER MANAGEMENT */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs p-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="font-serif text-lg font-bold text-stone-900 flex items-center space-x-2">
            <Users className="h-5 w-5 text-teal-700" />
            <span>Quản lý Người dùng ({users.length})</span>
          </h2>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <form onSubmit={handleSearchUsers} className="flex items-center space-x-1.5 flex-1 sm:flex-initial">
              <input
                type="text"
                value={userKeyword}
                onChange={(e) => setUserKeyword(e.target.value)}
                placeholder="Tìm tên hoặc email..."
                className="p-2 text-xs bg-[#FAF8F5] border border-stone-200 rounded-xl focus:ring-2 focus:ring-teal-600"
              />
              <button
                type="submit"
                className="p-2 bg-teal-700 text-white rounded-xl hover:bg-teal-800 transition"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="p-2 text-xs bg-[#FAF8F5] border border-stone-200 rounded-xl focus:ring-2 focus:ring-teal-600"
            >
              <option value="all">Tất cả vai trò</option>
              <option value="student">Sinh viên</option>
              <option value="teacher">Giảng viên</option>
              <option value="admin">Quản trị viên</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] text-stone-600 uppercase font-semibold border-b border-stone-200">
              <tr>
                <th className="py-3.5 px-4">Người dùng</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Vai trò</th>
                <th className="py-3.5 px-4">Trạng thái</th>
                <th className="py-3.5 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-stone-50/70 transition">
                  <td className="py-3.5 px-4 flex items-center space-x-2.5">
                    <div className="h-7 w-7 rounded-full bg-teal-100 text-teal-800 font-bold flex items-center justify-center">
                      {u.name?.charAt(0) || 'U'}
                    </div>
                    <span className="font-semibold text-stone-800">{u.name}</span>
                  </td>

                  <td className="py-3.5 px-4 text-stone-600">{u.email}</td>

                  <td className="py-3.5 px-4">
                    <select
                      value={u.role}
                      onChange={(e) => handleChangeRole(u._id, e.target.value)}
                      className="px-2.5 py-1 text-xs bg-[#FAF8F5] border border-stone-200 rounded-lg focus:ring-1 focus:ring-teal-600"
                    >
                      <option value="student">Sinh viên</option>
                      <option value="teacher">Giảng viên</option>
                      <option value="admin">Quản trị viên</option>
                    </select>
                  </td>

                  <td className="py-3.5 px-4">
                    {u.isLocked ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-100 text-rose-700">
                        Đã khóa
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-700">
                        Hoạt động
                      </span>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-right space-x-1.5">
                    <button
                      onClick={() => handleToggleLock(u._id)}
                      className={`p-1.5 rounded-lg transition ${
                        u.isLocked
                          ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                          : 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                      }`}
                      title={u.isLocked ? 'Mở khóa tài khoản' : 'Khóa tài khoản'}
                    >
                      {u.isLocked ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                    </button>

                    <button
                      onClick={() => handleDeleteUser(u._id)}
                      className="p-1.5 bg-stone-100 text-stone-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Xóa tài khoản"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 2: SYSTEM COURSES MANAGEMENT */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs p-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="font-serif text-lg font-bold text-stone-900 flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-amber-600" />
            <span>Quản lý Khóa học Hệ thống ({courses.length})</span>
          </h2>

          <select
            value={courseCategoryFilter}
            onChange={(e) => setCourseCategoryFilter(e.target.value)}
            className="p-2 text-xs bg-[#FAF8F5] border border-stone-200 rounded-xl focus:ring-2 focus:ring-teal-600"
          >
            <option value="Tất cả">Tất cả danh mục</option>
            <option value="Công nghệ thông tin">Công nghệ thông tin</option>
            <option value="Khoa học máy tính">Khoa học máy tính</option>
            <option value="Thiết kế đồ họa">Thiết kế đồ họa</option>
            <option value="Kinh tế">Kinh tế</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] text-stone-600 uppercase font-semibold border-b border-stone-200">
              <tr>
                <th className="py-3.5 px-4">Tên Khóa học</th>
                <th className="py-3.5 px-4">Giảng viên</th>
                <th className="py-3.5 px-4">Danh mục</th>
                <th className="py-3.5 px-4">Số SV</th>
                <th className="py-3.5 px-4">Trạng thái</th>
                <th className="py-3.5 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {courses.map((c) => (
                <tr key={c._id} className="hover:bg-stone-50/70 transition">
                  <td className="py-3.5 px-4 font-bold text-stone-800">{c.title}</td>
                  <td className="py-3.5 px-4 text-stone-600">{c.teacher?.name}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 font-medium">
                      {c.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-stone-700">{c.studentCount || 0}</td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleToggleCourseStatus(c)}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition ${
                        c.status === 'open'
                          ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                          : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                      }`}
                      title="Bấm để Đóng/Mở khóa học"
                    >
                      {c.status === 'open' ? 'Mở' : 'Đóng'}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleDeleteCourse(c._id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Xóa khóa học"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
