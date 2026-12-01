import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  BookOpen,
  Users,
  Calendar,
  CheckCircle,
  FileText,
  PlayCircle,
  ArrowRight,
  ShieldAlert,
  GraduationCap,
} from 'lucide-react';

const CourseDetailPage = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const { user, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourseDetail();
  }, [id]);

  const fetchCourseDetail = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/courses/${id}`);
      if (res.data.success) {
        setCourse(res.data.course);
      }
    } catch (err) {
      console.error(err);
      setError('Không thể tải thông tin khóa học');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      setEnrolling(true);
      setError('');
      setMessage('');
      const res = await API.post(`/enrollments/${id}`);
      if (res.data.success) {
        setMessage('Chúc mừng! Bạn đã ghi danh thành công.');
        setCourse({ ...course, isEnrolled: true, studentCount: (course.studentCount || 0) + 1 });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Ghi danh không thành công');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-700"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-xl mx-auto my-16 p-6 bg-white rounded-3xl border border-stone-200 text-center">
        <h3 className="text-lg font-bold text-stone-800">Không tìm thấy khóa học</h3>
        <Link to="/" className="mt-4 inline-block text-sm text-teal-700 font-semibold">
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const isOwner = course.teacher?._id === user?._id || isAdmin;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Messages */}
      {message && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 shrink-0" />
          <span>{message}</span>
        </div>
      )}
      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center space-x-2">
          <ShieldAlert className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Course Header Banner */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200/70">
              {course.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/70">
              Trình độ: {course.level}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                course.status === 'open'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              {course.status === 'open' ? 'Đang mở ghi danh' : 'Đã đóng'}
            </span>
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
            {course.title}
          </h1>

          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            {course.description}
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-stone-100 text-xs sm:text-sm text-stone-600">
            <div className="flex items-center space-x-2.5">
              <div className="h-9 w-9 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold">
                {course.teacher?.name?.charAt(0) || 'G'}
              </div>
              <div>
                <span className="text-[11px] text-stone-400 block leading-none">
                  Giảng viên phụ trách
                </span>
                <span className="font-semibold text-stone-800">{course.teacher?.name}</span>
              </div>
            </div>

            <div className="flex items-center space-x-1.5">
              <Users className="h-4 w-4 text-amber-600" />
              <span>
                <strong>{course.studentCount || 0}</strong> sinh viên đã ghi danh
              </span>
            </div>

            <div className="flex items-center space-x-1.5">
              <BookOpen className="h-4 w-4 text-teal-700" />
              <span>
                <strong>{course.lessons?.length || 0}</strong> bài giảng
              </span>
            </div>
          </div>
        </div>

        {/* Thumbnail & Enrollment Action Box */}
        <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-stone-200 flex flex-col space-y-5">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-44 object-cover rounded-xl shadow-xs"
          />

          <div className="space-y-3">
            {course.isEnrolled ? (
              <Link
                to={`/classroom/${course._id}`}
                className="w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm flex items-center justify-center space-x-2 shadow-xs transition"
              >
                <PlayCircle className="h-5 w-5" />
                <span>Vào lớp học ngay</span>
              </Link>
            ) : isOwner ? (
              <Link
                to="/teacher/dashboard"
                className="w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm flex items-center justify-center space-x-2 shadow-xs transition"
              >
                <span>Quản lý khóa học này</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <button
                onClick={handleEnroll}
                disabled={enrolling || course.status !== 'open'}
                className="w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm flex items-center justify-center space-x-2 shadow-xs transition disabled:opacity-50"
              >
                <GraduationCap className="h-5 w-5" />
                <span>{enrolling ? 'Đang ghi danh...' : 'Ghi danh khóa học'}</span>
              </button>
            )}

            <p className="text-center text-[11px] text-stone-500">
              Truy cập không giới hạn bài giảng và tài liệu học tập
            </p>
          </div>
        </div>
      </div>

      {/* Syllabus & Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {/* Lessons List (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs">
            <h2 className="font-serif text-lg font-bold text-stone-900 mb-4 flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-teal-700" />
              <span>Nội dung chương trình học ({course.lessons?.length || 0} bài học)</span>
            </h2>

            {course.lessons?.length === 0 ? (
              <p className="text-sm text-stone-500 italic py-4">Chưa có bài học nào được tải lên.</p>
            ) : (
              <div className="space-y-3">
                {course.lessons?.map((lesson, idx) => (
                  <div
                    key={lesson._id}
                    className="p-4 rounded-2xl border border-stone-100 bg-[#FAF8F5] hover:bg-teal-50/40 transition flex items-start justify-between space-x-3"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="bg-teal-100 text-teal-800 font-bold text-xs px-2.5 py-1.5 rounded-lg shrink-0 mt-0.5">
                        #{idx + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-stone-800">{lesson.title}</h4>
                        <p className="text-xs text-stone-500 mt-1 line-clamp-2">{lesson.content}</p>
                      </div>
                    </div>

                    {lesson.videoUrl && (
                      <span className="shrink-0 text-xs text-teal-700 flex items-center space-x-1 font-medium bg-white px-2.5 py-1 rounded-full border border-stone-200">
                        <PlayCircle className="h-3.5 w-3.5" />
                        <span>Video</span>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Assignments Sidebar (1 Col) */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs">
            <h2 className="font-serif text-lg font-bold text-stone-900 mb-4 flex items-center space-x-2">
              <FileText className="h-5 w-5 text-amber-600" />
              <span>Bài tập được giao ({course.assignments?.length || 0})</span>
            </h2>

            {course.assignments?.length === 0 ? (
              <p className="text-sm text-stone-500 italic py-4">Chưa có bài tập nào được giao.</p>
            ) : (
              <div className="space-y-3">
                {course.assignments?.map((assignment) => (
                  <div
                    key={assignment._id}
                    className="p-4 rounded-2xl border border-stone-100 bg-[#FAF8F5] space-y-2"
                  >
                    <h4 className="font-semibold text-sm text-stone-800">{assignment.title}</h4>
                    <div className="flex items-center justify-between text-xs text-stone-500 pt-1">
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-3.5 w-3.5 text-rose-500" />
                        <span>Hạn nộp: {new Date(assignment.dueDate).toLocaleDateString('vi-VN')}</span>
                      </span>
                      <span className="font-semibold text-teal-700">
                        Thang điểm: {assignment.maxScore}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
