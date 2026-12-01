import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  GraduationCap,
  BookOpen,
  LayoutDashboard,
  ShieldAlert,
  LogOut,
  LogIn,
  UserPlus,
} from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, logout, isAdmin, isTeacher, isStudent } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            Quản trị viên
          </span>
        );
      case 'teacher':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
            Giảng viên
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-50 text-teal-800 border border-teal-200">
            Sinh viên
          </span>
        );
    }
  };

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-full text-sm font-medium transition flex items-center space-x-1.5 ${
      isActive
        ? 'bg-teal-50 text-teal-800 font-semibold border border-teal-200/70'
        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
    }`;

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Navigation Links */}
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="bg-teal-700 group-hover:bg-teal-800 text-amber-100 p-2 rounded-xl shadow-xs transition">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg tracking-tight leading-none text-stone-900">
                  DNTU Classroom
                </span>
                <span className="text-[11px] text-stone-500 font-medium mt-0.5">
                  Cổng Học tập Trực tuyến
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center space-x-1.5">
              <NavLink to="/" end className={navLinkClass}>
                <span>Khám phá Khóa học</span>
              </NavLink>

              {isStudent && (
                <NavLink to="/my-courses" className={navLinkClass}>
                  <BookOpen className="h-4 w-4" />
                  <span>Khóa học của tôi</span>
                </NavLink>
              )}

              {isTeacher && (
                <NavLink to="/teacher/dashboard" className={navLinkClass}>
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Quản lý Lớp học</span>
                </NavLink>
              )}

              {isAdmin && (
                <NavLink to="/admin/dashboard" className={navLinkClass}>
                  <ShieldAlert className="h-4 w-4 text-rose-600" />
                  <span>Quản trị Hệ thống</span>
                </NavLink>
              )}
            </div>
          </div>

          {/* Right Action / Auth Buttons */}
          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3.5">
                <div className="hidden sm:flex flex-col items-end">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-sm text-stone-900">{user?.name}</span>
                    {getRoleBadge(user?.role)}
                  </div>
                  <span className="text-xs text-stone-500">{user?.email}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Link
                    to="/profile"
                    className="p-1 rounded-full hover:bg-stone-100 border border-stone-200 transition"
                    title="Thông tin tài khoản"
                  >
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-sm">
                        {user?.name?.charAt(0) || 'U'}
                      </div>
                    )}
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-full text-stone-500 hover:text-rose-700 hover:bg-rose-50 transition"
                    title="Đăng xuất"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2.5">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-stone-700 hover:text-teal-800 hover:bg-stone-100 rounded-full transition flex items-center space-x-1.5"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Đăng nhập</span>
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-full shadow-xs transition flex items-center space-x-1.5"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Đăng ký</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
