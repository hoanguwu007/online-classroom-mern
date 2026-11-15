import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  GraduationCap,
  BookOpen,
  LayoutDashboard,
  ShieldAlert,
  User,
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
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-700 border border-rose-200">Quản trị viên</span>;
      case 'teacher':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700 border border-indigo-200">Giảng viên</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 border border-emerald-200">Sinh viên</span>;
    }
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Navigation Links */}
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 transition">
              <div className="bg-indigo-600 text-white p-2 rounded-xl shadow-xs">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight leading-none text-slate-900">DNTU Classroom</span>
                <span className="text-[10px] text-slate-500 font-medium">Hệ thống Lớp học Trực tuyến</span>
              </div>
            </Link>

            <div className="hidden md:flex items-center space-x-1">
              <Link
                to="/"
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-indigo-600 transition"
              >
                Khám phá Khóa học
              </Link>

              {isStudent && (
                <Link
                  to="/my-courses"
                  className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-indigo-600 transition flex items-center space-x-1.5"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Khóa học của tôi</span>
                </Link>
              )}

              {isTeacher && (
                <Link
                  to="/teacher/dashboard"
                  className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-indigo-600 transition flex items-center space-x-1.5"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Quản lý Lớp học</span>
                </Link>
              )}

              {isAdmin && (
                <Link
                  to="/admin/dashboard"
                  className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-indigo-600 transition flex items-center space-x-1.5"
                >
                  <ShieldAlert className="h-4 w-4 text-rose-600" />
                  <span>Quản trị Hệ thống</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right Action / Auth Buttons */}
          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="hidden sm:flex flex-col items-end">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-sm text-slate-900">{user?.name}</span>
                    {getRoleBadge(user?.role)}
                  </div>
                  <span className="text-xs text-slate-500">{user?.email}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Link
                    to="/profile"
                    className="p-1.5 rounded-full hover:bg-slate-100 border border-slate-200 transition"
                    title="Thông tin tài khoản"
                  >
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                        {user?.name?.charAt(0) || 'U'}
                      </div>
                    )}
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
                    title="Đăng xuất"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-indigo-600 transition flex items-center space-x-1"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Đăng nhập</span>
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition flex items-center space-x-1"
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
