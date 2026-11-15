import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import {
  Search,
  BookOpen,
  Users,
  Clock,
  Sparkles,
  ArrowRight,
  Filter,
  CheckCircle,
} from 'lucide-react';

const CATEGORIES = [
  'Tất cả',
  'Công nghệ thông tin',
  'Khoa học máy tính',
  'Thiết kế đồ họa',
  'Kinh tế',
];

const HomePage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  useEffect(() => {
    fetchCourses();
  }, [selectedCategory]);

  const fetchCourses = async (searchKw = keyword) => {
    try {
      setLoading(true);
      let url = '/courses?';
      if (searchKw) url += `keyword=${encodeURIComponent(searchKw)}&`;
      if (selectedCategory && selectedCategory !== 'Tất cả') {
        url += `category=${encodeURIComponent(selectedCategory)}&`;
      }
      const res = await API.get(url);
      if (res.data.success) {
        setCourses(res.data.courses);
      }
    } catch (error) {
      console.error('Lỗi tải danh sách khóa học:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchCourses(keyword);
  };

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Nền tảng Lớp học Trực tuyến MERN Stack - Vũ Hoàng Anh (1822040470)</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Nâng tầm tri thức với <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-sky-300">
              DNTU Online Classroom
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-indigo-100/80">
            Hệ thống quản lý học tập trực tuyến hiện đại dành cho Giảng viên & Sinh viên.
            Đăng ký tham gia các khóa học chất lượng cao, xem bài giảng video, nộp bài tập và nhận đánh giá trực tiếp.
          </p>

          {/* Search Box */}
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-xl mx-auto flex items-center bg-white rounded-2xl p-1.5 shadow-xl shadow-indigo-950/40"
          >
            <div className="pl-3 text-slate-400">
              <Search className="h-5 w-5" />
            </div>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Tìm kiếm khóa học, ví dụ: MERN Stack, React, Thiết kế..."
              className="w-full px-3 py-2 text-sm text-slate-800 focus:outline-none placeholder-slate-400"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition"
            >
              Tìm kiếm
            </button>
          </form>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-bold text-slate-700">Danh mục:</span>
            <div className="flex flex-wrap gap-1.5 ml-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs text-slate-500 font-medium">
            Hiển thị <span className="font-bold text-slate-800">{courses.length}</span> khóa học
          </div>
        </div>

        {/* Course Cards Grid */}
        {loading ? (
          <div className="flex items-center justify-center min-h-[300px]">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
          </div>
        ) : courses.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 my-8">
            <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-slate-700">Không tìm thấy khóa học nào</h3>
            <p className="text-xs text-slate-500 mt-1">
              Vui lòng thử tìm kiếm với từ khóa khác hoặc chuyển danh mục.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {courses.map((course) => (
              <div
                key={course._id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group"
              >
                {/* Course Image */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex space-x-1.5">
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/90 backdrop-blur-xs text-indigo-700 shadow-xs">
                      {course.category}
                    </span>
                    <span className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-slate-900/70 text-white backdrop-blur-xs">
                      {course.level}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-900 group-hover:text-indigo-600 transition line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                    {/* Teacher Info */}
                    <div className="flex items-center space-x-2.5">
                      {course.teacher?.avatar ? (
                        <img
                          src={course.teacher.avatar}
                          alt={course.teacher.name}
                          className="h-7 w-7 rounded-full object-cover"
                        />
                      ) : (
                        <div className="h-7 w-7 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                          {course.teacher?.name?.charAt(0) || 'G'}
                        </div>
                      )}
                      <span className="text-xs font-medium text-slate-700">
                        {course.teacher?.name || 'Giảng viên DNTU'}
                      </span>
                    </div>

                    {/* Stats & View Button */}
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center space-x-3">
                        <span className="flex items-center space-x-1">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>{course.lessonCount || 0} bài</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Users className="h-3.5 w-3.5" />
                          <span>{course.studentCount || 0} SV</span>
                        </span>
                      </div>

                      <Link
                        to={`/courses/${course._id}`}
                        className="inline-flex items-center space-x-1 font-semibold text-indigo-600 hover:text-indigo-700 transition"
                      >
                        <span>Chi tiết</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
