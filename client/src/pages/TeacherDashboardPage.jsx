import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  BookOpen,
  Plus,
  Users,
  FileText,
  Trash2,
  CheckCircle,
  AlertCircle,
  Award,
  Pencil,
  X,
} from 'lucide-react';

const TeacherDashboardPage = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Modals state
  const [showCreateCourseModal, setShowCreateCourseModal] = useState(false);
  const [showEditCourseModal, setShowEditCourseModal] = useState(false);
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [showGradingModal, setShowGradingModal] = useState(false);
  const [showStudentsModal, setShowStudentsModal] = useState(false);

  const [activeCourse, setActiveCourse] = useState(null);

  const [courseForm, setCourseForm] = useState({
    title: '',
    description: '',
    category: 'Công nghệ thông tin',
    level: 'Cơ bản',
    thumbnail: '',
    status: 'open',
  });

  const [lessonForm, setLessonForm] = useState({
    title: '',
    content: '',
    videoUrl: '',
    file: null,
  });

  const [assignmentForm, setAssignmentForm] = useState({
    title: '',
    description: '',
    dueDate: '',
    maxScore: 10,
    file: null,
  });

  const [courseAssignments, setCourseAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissionsList, setSubmissionsList] = useState([]);
  const [enrolledStudents, setEnrolledStudents] = useState([]);

  useEffect(() => {
    fetchTeacherCourses();
  }, []);

  const fetchTeacherCourses = async () => {
    try {
      setLoading(true);
      const res = await API.get('/courses/teacher/my-courses');
      if (res.data.success) {
        setCourses(res.data.courses);
      }
    } catch (err) {
      console.error(err);
      setError('Lỗi khi tải danh sách lớp học phụ trách');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/courses', courseForm);
      if (res.data.success) {
        setMessage('Tạo khóa học mới thành công!');
        setShowCreateCourseModal(false);
        setCourseForm({
          title: '',
          description: '',
          category: 'Công nghệ thông tin',
          level: 'Cơ bản',
          thumbnail: '',
          status: 'open',
        });
        fetchTeacherCourses();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi khi tạo khóa học');
    }
  };

  const handleOpenEditCourse = (course) => {
    setActiveCourse(course);
    setCourseForm({
      title: course.title || '',
      description: course.description || '',
      category: course.category || 'Công nghệ thông tin',
      level: course.level || 'Cơ bản',
      thumbnail: course.thumbnail || '',
      status: course.status || 'open',
    });
    setShowEditCourseModal(true);
  };

  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    if (!activeCourse) return;
    try {
      const res = await API.put(`/courses/${activeCourse._id}`, courseForm);
      if (res.data.success) {
        setMessage('Cập nhật thông tin khóa học thành công!');
        setShowEditCourseModal(false);
        fetchTeacherCourses();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi khi cập nhật khóa học');
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa khóa học này cùng toàn bộ bài học và bài tập?')) {
      return;
    }
    try {
      const res = await API.delete(`/courses/${courseId}`);
      if (res.data.success) {
        setMessage('Đã xóa khóa học thành công!');
        fetchTeacherCourses();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi xóa khóa học');
    }
  };

  const handleCreateLesson = async (e) => {
    e.preventDefault();
    if (!activeCourse) return;
    try {
      const formData = new FormData();
      formData.append('courseId', activeCourse._id);
      formData.append('title', lessonForm.title);
      formData.append('content', lessonForm.content);
      formData.append('videoUrl', lessonForm.videoUrl);
      if (lessonForm.file) formData.append('file', lessonForm.file);

      const res = await API.post('/lessons', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.success) {
        setMessage('Thêm bài giảng thành công!');
        setShowLessonModal(false);
        setLessonForm({ title: '', content: '', videoUrl: '', file: null });
        fetchTeacherCourses();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi thêm bài giảng');
    }
  };

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    if (!activeCourse) return;
    try {
      const formData = new FormData();
      formData.append('courseId', activeCourse._id);
      formData.append('title', assignmentForm.title);
      formData.append('description', assignmentForm.description);
      formData.append('dueDate', assignmentForm.dueDate);
      formData.append('maxScore', assignmentForm.maxScore);
      if (assignmentForm.file) formData.append('file', assignmentForm.file);

      const res = await API.post('/assignments', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.success) {
        setMessage('Giao bài tập mới thành công!');
        setShowAssignmentModal(false);
        setAssignmentForm({ title: '', description: '', dueDate: '', maxScore: 10, file: null });
        fetchTeacherCourses();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi giao bài tập');
    }
  };

  const handleOpenGrading = async (course) => {
    setActiveCourse(course);
    try {
      const resAssignments = await API.get(`/assignments/course/${course._id}`);
      if (resAssignments.data.success && resAssignments.data.assignments.length > 0) {
        const list = resAssignments.data.assignments;
        setCourseAssignments(list);
        setSelectedAssignment(list[0]);
        fetchSubmissions(list[0]._id);
      } else {
        setCourseAssignments([]);
        setSelectedAssignment(null);
        setSubmissionsList([]);
      }
      setShowGradingModal(true);
    } catch (err) {
      setError('Lỗi tải danh sách bài tập');
    }
  };

  const fetchSubmissions = async (assignmentId) => {
    try {
      const res = await API.get(`/submissions/assignment/${assignmentId}`);
      if (res.data.success) {
        setSubmissionsList(res.data.submissions);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveGrade = async (submissionId, scoreVal, feedbackVal) => {
    try {
      const res = await API.put(`/submissions/${submissionId}/grade`, {
        score: scoreVal,
        feedback: feedbackVal,
      });

      if (res.data.success) {
        setMessage('Chấm điểm bài nộp thành công!');
        if (selectedAssignment) fetchSubmissions(selectedAssignment._id);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi khi lưu điểm');
    }
  };

  const handleOpenStudents = async (course) => {
    setActiveCourse(course);
    try {
      const res = await API.get(`/enrollments/course/${course._id}/students`);
      if (res.data.success) {
        setEnrolledStudents(res.data.students);
        setShowStudentsModal(true);
      }
    } catch (err) {
      setError('Lỗi lấy danh sách sinh viên');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header & New Course Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
            Quản lý Lớp học &amp; Giảng dạy
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Chào mừng <strong className="text-stone-800">{user?.name}</strong>. Quản lý nội dung bài giảng, bài tập và chấm điểm sinh viên.
          </p>
        </div>

        <button
          onClick={() => setShowCreateCourseModal(true)}
          className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-full text-sm font-semibold shadow-xs flex items-center space-x-2 transition"
        >
          <Plus className="h-4 w-4" />
          <span>Tạo khóa học mới</span>
        </button>
      </div>

      {/* Messages */}
      {message && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 shrink-0" />
            <span>{message}</span>
          </div>
          <button onClick={() => setMessage('')} className="text-emerald-600 hover:text-emerald-800">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
          <button onClick={() => setError('')} className="text-rose-500 hover:text-rose-700">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Courses List */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[40vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-700"></div>
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-stone-200">
          <BookOpen className="h-12 w-12 text-stone-300 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-stone-700">Chưa có khóa học nào được tạo</h3>
          <p className="text-xs text-stone-500 mt-1 mb-5">
            Bấm vào nút "Tạo khóa học mới" để bắt đầu mở lớp học trực tuyến.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {courses.map((course) => (
            <div
              key={course._id}
              className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col md:flex-row gap-6 items-start"
            >
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full md:w-56 h-36 object-cover rounded-2xl shrink-0"
              />

              <div className="flex-1 space-y-3 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200/60">
                    {course.category}
                  </span>
                  <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-stone-100 text-stone-700">
                    Trình độ: {course.level}
                  </span>
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-semibold ${
                      course.status === 'open'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {course.status === 'open' ? 'Đang mở' : 'Đã đóng'}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-lg text-stone-900 leading-snug">
                  {course.title}
                </h3>
                <p className="text-xs text-stone-500 line-clamp-2">{course.description}</p>

                {/* Counters */}
                <div className="flex flex-wrap gap-5 text-xs text-stone-600 pt-2 border-t border-stone-100">
                  <span className="flex items-center space-x-1.5 font-medium">
                    <Users className="h-4 w-4 text-teal-700" />
                    <span>
                      <strong>{course.studentCount || 0}</strong> Sinh viên ghi danh
                    </span>
                  </span>
                  <span className="flex items-center space-x-1.5 font-medium">
                    <BookOpen className="h-4 w-4 text-emerald-700" />
                    <span>
                      <strong>{course.lessonCount || 0}</strong> Bài học
                    </span>
                  </span>
                  <span className="flex items-center space-x-1.5 font-medium">
                    <FileText className="h-4 w-4 text-amber-600" />
                    <span>
                      <strong>{course.assignmentCount || 0}</strong> Bài tập
                    </span>
                  </span>
                </div>

                {/* Action Buttons Toolbar */}
                <div className="flex flex-wrap items-center gap-2 pt-3">
                  <button
                    onClick={() => {
                      setActiveCourse(course);
                      setShowLessonModal(true);
                    }}
                    className="px-3.5 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200/70 text-xs font-semibold rounded-full transition flex items-center space-x-1.5"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Thêm Bài học</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveCourse(course);
                      setShowAssignmentModal(true);
                    }}
                    className="px-3.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/70 text-xs font-semibold rounded-full transition flex items-center space-x-1.5"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Giao Bài tập</span>
                  </button>

                  <button
                    onClick={() => handleOpenGrading(course)}
                    className="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/70 text-xs font-semibold rounded-full transition flex items-center space-x-1.5"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>Chấm điểm</span>
                  </button>

                  <button
                    onClick={() => handleOpenStudents(course)}
                    className="px-3.5 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold rounded-full transition flex items-center space-x-1.5"
                  >
                    <Users className="h-3.5 w-3.5" />
                    <span>DS Sinh viên</span>
                  </button>

                  <div className="flex items-center space-x-1 ml-auto">
                    <button
                      onClick={() => handleOpenEditCourse(course)}
                      className="px-3 py-1.5 bg-stone-100 hover:bg-teal-50 text-stone-600 hover:text-teal-800 text-xs font-semibold rounded-full transition flex items-center space-x-1"
                      title="Chỉnh sửa khóa học"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Sửa</span>
                    </button>

                    <button
                      onClick={() => handleDeleteCourse(course._id)}
                      className="p-2 text-stone-400 hover:text-rose-600 rounded-full transition"
                      title="Xóa khóa học"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL: TẠO / CHỈNH SỬA KHÓA HỌC */}
      {(showCreateCourseModal || showEditCourseModal) && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-xl border border-stone-200">
            <div className="flex justify-between items-center pb-2 border-b border-stone-100">
              <h3 className="font-serif font-bold text-base text-stone-900">
                {showEditCourseModal ? 'Cập nhật thông tin khóa học' : 'Tạo khóa học / Lớp học mới'}
              </h3>
              <button
                onClick={() => {
                  setShowCreateCourseModal(false);
                  setShowEditCourseModal(false);
                }}
                className="text-stone-400 hover:text-stone-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={showEditCourseModal ? handleUpdateCourse : handleCreateCourse}
              className="space-y-3"
            >
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Tên khóa học</label>
                <input
                  type="text"
                  required
                  value={courseForm.title}
                  onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                  placeholder="Ví dụ: Lập trình Web Fullstack với MERN"
                  className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Mô tả tóm tắt</label>
                <textarea
                  rows={3}
                  required
                  value={courseForm.description}
                  onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                  placeholder="Nội dung, mục tiêu và kết quả đạt được sau khóa học..."
                  className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Danh mục</label>
                  <select
                    value={courseForm.category}
                    onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                  >
                    <option value="Công nghệ thông tin">Công nghệ thông tin</option>
                    <option value="Khoa học máy tính">Khoa học máy tính</option>
                    <option value="Thiết kế đồ họa">Thiết kế đồ họa</option>
                    <option value="Kinh tế">Kinh tế</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Trình độ</label>
                  <select
                    value={courseForm.level}
                    onChange={(e) => setCourseForm({ ...courseForm, level: e.target.value })}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                  >
                    <option value="Cơ bản">Cơ bản</option>
                    <option value="Trung cấp">Trung cấp</option>
                    <option value="Nâng cao">Nâng cao</option>
                  </select>
                </div>
              </div>

              {showEditCourseModal && (
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Trạng thái lớp học</label>
                  <select
                    value={courseForm.status}
                    onChange={(e) => setCourseForm({ ...courseForm, status: e.target.value })}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                  >
                    <option value="open">Đang mở ghi danh</option>
                    <option value="closed">Đã đóng ghi danh</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Link Ảnh Bìa (Thumbnail)
                </label>
                <input
                  type="url"
                  value={courseForm.thumbnail}
                  onChange={(e) => setCourseForm({ ...courseForm, thumbnail: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateCourseModal(false);
                    setShowEditCourseModal(false);
                  }}
                  className="px-4 py-2 border border-stone-200 text-stone-600 text-xs font-semibold rounded-full hover:bg-stone-50"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-full shadow-xs"
                >
                  {showEditCourseModal ? 'Cập Nhật' : 'Lưu Khóa Học'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: THÊM BÀI HỌC */}
      {showLessonModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-xl border border-stone-200">
            <div className="flex justify-between items-center pb-2 border-b border-stone-100">
              <div>
                <h3 className="font-serif font-bold text-base text-stone-900">Thêm bài học mới</h3>
                <p className="text-xs text-stone-500">Lớp: {activeCourse?.title}</p>
              </div>
              <button
                onClick={() => setShowLessonModal(false)}
                className="text-stone-400 hover:text-stone-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateLesson} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Tiêu đề bài học</label>
                <input
                  type="text"
                  required
                  value={lessonForm.title}
                  onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
                  placeholder="Ví dụ: Giới thiệu Express Router và Controller"
                  className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Link Video bài giảng (YouTube URL)
                </label>
                <input
                  type="url"
                  value={lessonForm.videoUrl}
                  onChange={(e) => setLessonForm({ ...lessonForm, videoUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Nội dung bài giảng / Tài liệu đọc
                </label>
                <textarea
                  rows={4}
                  value={lessonForm.content}
                  onChange={(e) => setLessonForm({ ...lessonForm, content: e.target.value })}
                  placeholder="Ghi chú bài giảng, code mẫu hoặc hướng dẫn..."
                  className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Đính kèm tài liệu học tập (PDF, DOCX, ZIP)
                </label>
                <input
                  type="file"
                  onChange={(e) => setLessonForm({ ...lessonForm, file: e.target.files[0] })}
                  className="block w-full text-xs text-stone-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-teal-50 file:text-teal-800 hover:file:bg-teal-100"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLessonModal(false)}
                  className="px-4 py-2 border border-stone-200 text-stone-600 text-xs font-semibold rounded-full hover:bg-stone-50"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-full shadow-xs"
                >
                  Thêm Bài Học
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: GIAO BÀI TẬP */}
      {showAssignmentModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-xl border border-stone-200">
            <div className="flex justify-between items-center pb-2 border-b border-stone-100">
              <div>
                <h3 className="font-serif font-bold text-base text-stone-900">Giao bài tập mới</h3>
                <p className="text-xs text-stone-500">Lớp: {activeCourse?.title}</p>
              </div>
              <button
                onClick={() => setShowAssignmentModal(false)}
                className="text-stone-400 hover:text-stone-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAssignment} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Tiêu đề bài tập</label>
                <input
                  type="text"
                  required
                  value={assignmentForm.title}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, title: e.target.value })}
                  placeholder="Ví dụ: Bài tập thực hành số 1"
                  className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Yêu cầu chi tiết</label>
                <textarea
                  rows={4}
                  required
                  value={assignmentForm.description}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, description: e.target.value })}
                  placeholder="Mô tả cụ thể yêu cầu cần nộp, tiêu chí đánh giá..."
                  className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Hạn nộp</label>
                  <input
                    type="datetime-local"
                    required
                    value={assignmentForm.dueDate}
                    onChange={(e) => setAssignmentForm({ ...assignmentForm, dueDate: e.target.value })}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Thang điểm tối đa</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={assignmentForm.maxScore}
                    onChange={(e) => setAssignmentForm({ ...assignmentForm, maxScore: e.target.value })}
                    className="w-full p-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAssignmentModal(false)}
                  className="px-4 py-2 border border-stone-200 text-stone-600 text-xs font-semibold rounded-full hover:bg-stone-50"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-full shadow-xs"
                >
                  Giao Bài Tập
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CHẤM ĐIỂM BÀI NỘP */}
      {showGradingModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto border border-stone-200">
            <div className="flex justify-between items-center pb-2 border-b border-stone-100">
              <div>
                <h3 className="font-serif font-bold text-base text-stone-900">
                  Chấm điểm bài tập sinh viên
                </h3>
                <p className="text-xs text-stone-500">Lớp: {activeCourse?.title}</p>
              </div>
              <button
                onClick={() => setShowGradingModal(false)}
                className="text-stone-400 hover:text-stone-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {courseAssignments.length > 0 && (
              <div className="flex items-center space-x-3 bg-[#FAF8F5] p-3 rounded-2xl border border-stone-200">
                <label className="text-xs font-semibold text-stone-700 shrink-0">
                  Chọn bài tập:
                </label>
                <select
                  value={selectedAssignment?._id || ''}
                  onChange={(e) => {
                    const found = courseAssignments.find((a) => a._id === e.target.value);
                    if (found) {
                      setSelectedAssignment(found);
                      fetchSubmissions(found._id);
                    }
                  }}
                  className="flex-1 p-2 text-xs bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-teal-600"
                >
                  {courseAssignments.map((a) => (
                    <option key={a._id} value={a._id}>
                      {a.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {submissionsList.length === 0 ? (
              <p className="text-center py-8 text-xs text-stone-500 italic">
                Chưa có sinh viên nào nộp bài cho bài tập này.
              </p>
            ) : (
              <div className="space-y-4">
                {submissionsList.map((sub) => (
                  <div
                    key={sub._id}
                    className="p-4 rounded-2xl border border-stone-200 bg-[#FAF8F5] space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center space-x-2.5">
                        <div className="h-8 w-8 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center text-xs font-bold">
                          {sub.student?.name?.charAt(0) || 'S'}
                        </div>
                        <div>
                          <span className="font-bold text-xs text-stone-900">{sub.student?.name}</span>
                          <span className="text-[11px] text-stone-500 block">{sub.student?.email}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        {sub.status === 'graded' ? (
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                            Đã chấm: {sub.score} điểm
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                            Chờ chấm điểm
                          </span>
                        )}
                        <span className="text-[11px] text-stone-400">
                          Nộp lúc: {new Date(sub.submittedAt).toLocaleString('vi-VN')}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-stone-200/70 text-xs text-stone-700 whitespace-pre-line">
                      <span className="font-bold text-[11px] text-stone-500 block mb-1">
                        Nội dung bài nộp:
                      </span>
                      {sub.submissionText || 'Không có ghi chú text.'}
                    </div>

                    {sub.fileUrl && (
                      <div className="text-xs">
                        <a
                          href={`http://localhost:5000${sub.fileUrl}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-teal-700 hover:underline flex items-center space-x-1"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          <span>Tải file bài làm: {sub.fileName || 'Xem file'}</span>
                        </a>
                      </div>
                    )}

                    <div className="pt-2 border-t border-stone-200 flex flex-col sm:flex-row gap-2 items-center">
                      <input
                        type="number"
                        placeholder="Điểm (0-10)"
                        defaultValue={sub.score || ''}
                        id={`score-${sub._id}`}
                        className="w-24 p-2 text-xs bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-teal-600"
                      />
                      <input
                        type="text"
                        placeholder="Nhận xét của giảng viên..."
                        defaultValue={sub.feedback || ''}
                        id={`feedback-${sub._id}`}
                        className="flex-1 p-2 text-xs bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-teal-600"
                      />
                      <button
                        onClick={() => {
                          const scoreVal = document.getElementById(`score-${sub._id}`).value;
                          const feedbackVal = document.getElementById(`feedback-${sub._id}`).value;
                          handleSaveGrade(sub._id, scoreVal, feedbackVal);
                        }}
                        className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold rounded-full shadow-xs transition"
                      >
                        Lưu điểm
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL: DANH SÁCH SINH VIÊN */}
      {showStudentsModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-xl max-h-[80vh] overflow-y-auto border border-stone-200">
            <div className="flex justify-between items-center pb-2 border-b border-stone-100">
              <div>
                <h3 className="font-serif font-bold text-base text-stone-900">
                  Danh sách sinh viên đã ghi danh
                </h3>
                <p className="text-xs text-stone-500">Lớp: {activeCourse?.title}</p>
              </div>
              <button
                onClick={() => setShowStudentsModal(false)}
                className="text-stone-400 hover:text-stone-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {enrolledStudents.length === 0 ? (
              <p className="text-center py-6 text-xs text-stone-500 italic">
                Chưa có sinh viên nào ghi danh vào lớp này.
              </p>
            ) : (
              <div className="divide-y divide-stone-100">
                {enrolledStudents.map((item, idx) => (
                  <div key={item.enrollmentId} className="py-3 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-bold text-stone-400">#{idx + 1}</span>
                      <div>
                        <p className="text-xs font-bold text-stone-800">{item.student?.name}</p>
                        <p className="text-[11px] text-stone-500">{item.student?.email}</p>
                      </div>
                    </div>
                    <span className="text-[11px] text-stone-400">
                      Ghi danh: {new Date(item.enrolledAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherDashboardPage;
