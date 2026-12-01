import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { User, Mail, Lock, CheckCircle, AlertCircle } from 'lucide-react';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (password && password !== confirmPassword) {
      return setError('Mật khẩu nhập lại không khớp');
    }

    try {
      setLoading(true);
      const payload = { name };
      if (password) payload.password = password;

      const res = await API.put('/auth/update-profile', payload);
      if (res.data.success) {
        setMessage('Cập nhật thông tin thành công!');
        updateUser(res.data.user);
        setPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi cập nhật');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center space-x-4 pb-6 border-b border-stone-100">
          <div className="h-16 w-16 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-2xl">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold text-stone-900">{user?.name}</h1>
            <p className="text-xs text-stone-500">{user?.email}</p>
            <span className="inline-block mt-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200">
              Vai trò: {user?.role === 'admin' ? 'Quản trị viên' : user?.role === 'teacher' ? 'Giảng viên' : 'Sinh viên'}
            </span>
          </div>
        </div>

        {message && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-2xl flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 shrink-0" />
            <span>{message}</span>
          </div>
        )}
        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-2xl flex items-center space-x-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Họ và Tên</label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm bg-[#FAF8F5] border border-stone-200 rounded-xl focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Địa chỉ Email (Không thay đổi)
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm border border-stone-200 rounded-xl bg-stone-100 text-stone-500 cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Đổi Mật khẩu (để trống nếu không đổi)
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
              <input
                type="password"
                placeholder="Nhập mật khẩu mới..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm bg-[#FAF8F5] border border-stone-200 rounded-xl focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          {password && (
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Nhập lại Mật khẩu mới
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                <input
                  type="password"
                  placeholder="Xác nhận mật khẩu..."
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm bg-[#FAF8F5] border border-stone-200 rounded-xl focus:ring-2 focus:ring-teal-600"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-semibold rounded-full shadow-xs transition disabled:opacity-50"
          >
            {loading ? 'Đang cập nhật...' : 'Lưu Thay Đổi'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
