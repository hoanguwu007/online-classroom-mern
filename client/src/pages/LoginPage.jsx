import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Mail, Lock, GraduationCap, AlertCircle, CheckCircle2 } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
  };

  const handleQuickLogin = (testEmail, testPassword) => {
    setEmail(testEmail);
    setPassword(testPassword);
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Editorial Welcome Panel */}
        <div className="md:col-span-5 bg-[#11423F] text-white p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="inline-flex bg-white/10 p-3 rounded-2xl text-amber-200 border border-white/10">
              <GraduationCap className="h-8 w-8" />
            </div>
            <h2 className="font-serif text-2xl font-bold leading-snug">
              Chào mừng trở lại <br /> DNTU Classroom
            </h2>
            <p className="text-xs text-stone-200/85 leading-relaxed">
              Đăng nhập để tiếp tục theo dõi bài giảng, nộp bài tập trực tuyến và tương tác cùng giảng viên.
            </p>
          </div>

          <div className="mt-8 space-y-3 pt-6 border-t border-white/10 text-xs">
            <div className="flex items-center space-x-2 text-stone-200">
              <CheckCircle2 className="h-4 w-4 text-amber-300 shrink-0" />
              <span>Học tập linh hoạt theo tiến độ cá nhân</span>
            </div>
            <div className="flex items-center space-x-2 text-stone-200">
              <CheckCircle2 className="h-4 w-4 text-amber-300 shrink-0" />
              <span>Nhận điểm số và nhận xét trực tiếp</span>
            </div>
            <div className="pt-3 text-[11px] text-stone-300/80">
              Nhóm thực hiện: Vũ Hoàng Anh &amp; Phạm La Chí Bảo
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-8 sm:p-10">
          <div className="mb-6">
            <h1 className="font-serif text-2xl font-bold text-stone-900">Đăng nhập hệ thống</h1>
            <p className="text-xs text-stone-500 mt-1">
              Sử dụng tài khoản DNTU Classroom của bạn để tiếp tục
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-2xl bg-rose-50 border border-rose-200 flex items-center space-x-2 text-rose-700 text-sm">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Địa chỉ Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@classroom.edu.vn"
                  className="block w-full pl-10 pr-3 py-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Mật khẩu
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-3 py-2.5 bg-[#FAF8F5] border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center space-x-2 py-3 px-4 rounded-xl shadow-xs text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 transition disabled:opacity-50"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  <span>Đăng nhập</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Login Test Accounts */}
          <div className="mt-6 pt-5 border-t border-stone-100">
            <p className="text-xs font-semibold text-stone-500 text-center mb-3">
              Tài khoản dùng thử nhanh (Bấm để điền tự động):
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('admin@classroom.edu.vn', '123456')}
                className="px-2 py-2 text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl transition"
              >
                Quản trị viên
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('teacher@classroom.edu.vn', '123456')}
                className="px-2 py-2 text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-xl transition"
              >
                Giảng viên
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('student@classroom.edu.vn', '123456')}
                className="px-2 py-2 text-xs font-semibold bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-xl transition"
              >
                Sinh viên
              </button>
            </div>
          </div>

          <div className="mt-6 text-center text-sm text-stone-600">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="font-semibold text-teal-700 hover:text-teal-800">
              Đăng ký ngay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
