import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import {
  Search,
  BookOpen,
  Users,
  ArrowRight,
  SlidersHorizontal,
  Compass,
  Award,
  Layers,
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
    <div className="pb-20">
      {/* Editorial Asymmetric Hero Section */}
      <section className="relative bg-[#11423F] text-stone-100 overflow-hidden border-b border-teal-900">
        {/* Subtle warm organic glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 left-1/4 w-80 h-80 rounded-full bg-teal-400/10 blur-3xl pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-teal-900/80 border border-teal-700/70 text-amber-200 text-xs font-medium">
              <Compass className="h-3.5 w-3.5 text-amber-300" />
              <span>Khoa CNTT – Truyền thông • Trường ĐH Công nghệ Đồng Nai</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight leading-[1.18] text-white">
              Không gian học tập trực tuyến{' '}
              <span className="text-amber-300 italic font-semibold">gần gũi &amp; hiệu quả</span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base text-stone-200/90 leading-relaxed">
              Nền tảng hỗ trợ Giảng viên xây dựng bài giảng, giao bài tập và đánh giá trực tiếp; giúp Sinh viên chủ động ghi danh, theo dõi tiến độ và trau dồi kiến thức mọi lúc mọi nơi.
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-xl flex items-center bg-[#FAF8F5] rounded-2xl p-1.5 shadow-lg border border-stone-200"
            >
              <div className="pl-3.5 text-stone-400">
                <Search className="h-5 w-5" />
              </div>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Tìm kiếm khóa học: MERN Stack, Giải thuật, UI/UX..."
                className="w-full px-3 py-2.5 text-sm text-stone-800 bg-transparent focus:outline-none placeholder-stone-400"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-semibold transition shrink-0"
              >
                Tìm kiếm
              </button>
            </form>
          </div>

          {/* Right Column: Warm Editorial Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 space-y-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold">
                    Đề tài Tiểu luận MERN Stack
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white mt-0.5">
                    DNTU Online Classroom
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 text-xs font-semibold">
                  2026
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-white/10 rounded-2xl p-3">
                  <BookOpen className="h-4 w-4 text-amber-300 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">{courses.length}</p>
                  <p className="text-[11px] text-stone-300">Khóa học mở</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-3">
                  <Layers className="h-4 w-4 text-teal-300 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">3</p>
                  <p className="text-[11px] text-stone-300">Vai trò RBAC</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-3">
                  <Award className="h-4 w-4 text-amber-300 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">JWT</p>
                  <p className="text-[11px] text-stone-300">Bảo mật API</p>
                </div>
              </div>

              <div className="bg-black/20 rounded-2xl p-4 space-y-2 border border-white/10">
                <p className="text-[11px] uppercase tracking-wider text-stone-300 font-semibold">
                  Nhóm sinh viên phát triển
                </p>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">Vũ Hoàng Anh</span>
                    <span className="text-amber-200 font-mono">1822040470</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">Phạm La Chí Bảo</span>
                    <span className="text-amber-200 font-mono">1822040364</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center space-x-1.5 text-sm font-bold text-stone-800 mr-2">
              <SlidersHorizontal className="h-4 w-4 text-teal-700" />
              <span>Chủ đề:</span>
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-xs text-stone-500 font-medium">
            Đang hiển thị <span className="font-bold text-stone-900">{courses.length}</span> khóa học
          </div>
        </div>

        {/* Course Cards Grid */}
        {loading ? (
          <div className="flex items-center justify-center min-h-[300px]">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-700"></div>
          </div>
        ) : courses.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 my-8">
            <BookOpen className="h-12 w-12 text-stone-300 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-stone-800">Không tìm thấy khóa học phù hợp</h3>
            <p className="text-xs text-stone-500 mt-1">
              Bạn hãy thử tìm kiếm với từ khóa khác hoặc chọn danh mục "Tất cả".
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
            {courses.map((course) => (
              <article
                key={course._id}
                className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col group"
              >
                {/* Course Image */}
                <div className="relative h-48 overflow-hidden bg-stone-100">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"></div>
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FAF8F5]/95 text-teal-800 shadow-xs">
                      {course.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-600/90 text-white">
                      {course.level}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-teal-800 transition line-clamp-2 leading-snug">
                      {course.title}
                    </h3>
                    <p className="mt-2.5 text-xs text-stone-500 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-100 space-y-3.5">
                    {/* Teacher Info */}
                    <div className="flex items-center space-x-2.5">
                      {course.teacher?.avatar ? (
                        <img
                          src={course.teacher.avatar}
                          alt={course.teacher.name}
                          className="h-7 w-7 rounded-full object-cover border border-stone-200"
                        />
                      ) : (
                        <div className="h-7 w-7 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center text-xs font-bold">
                          {course.teacher?.name?.charAt(0) || 'G'}
                        </div>
                      )}
                      <span className="text-xs font-medium text-stone-700">
                        {course.teacher?.name || 'Giảng viên DNTU'}
                      </span>
                    </div>

                    {/* Stats & View Button */}
                    <div className="flex items-center justify-between text-xs text-stone-500">
                      <div className="flex items-center space-x-3.5">
                        <span className="flex items-center space-x-1">
                          <BookOpen className="h-3.5 w-3.5 text-teal-700" />
                          <span>{course.lessonCount || 0} bài học</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Users className="h-3.5 w-3.5 text-amber-600" />
                          <span>{course.studentCount || 0} SV</span>
                        </span>
                      </div>

                      <Link
                        to={`/courses/${course._id}`}
                        className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full bg-teal-50 hover:bg-teal-700 text-teal-800 hover:text-white font-semibold transition"
                      >
                        <span>Xem lớp</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
