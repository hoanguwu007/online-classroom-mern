# Hệ thống Lớp học Trực tuyến (Online Classroom) - MERN Stack

Nền tảng học tập trực tuyến xây dựng bằng **MongoDB, Express.js, React.js, Node.js (MERN Stack)**, cho phép Giảng viên tạo khóa học, đăng tải tài liệu, giao bài tập/chấm điểm; Sinh viên ghi danh học, nộp bài tập, xem điểm; và Quản trị viên quản lý người dùng, khóa học toàn hệ thống.

## Nhóm thực hiện
- **Vũ Hoàng Anh** — MSSV: `1822040470`
- **Phạm La Chí Bảo** — MSSV: `1822040364`

## Tính năng chính
- **Xác thực & Phân quyền:** Đăng ký, đăng nhập bảo mật bằng JWT & bcryptjs; phân 3 vai trò (`Admin`, `Teacher`, `Student`).
- **Giảng viên:** Tạo/sửa/xóa khóa học, đăng bài giảng (video, tài liệu PDF/DOCX), giao bài tập, xem danh sách sinh viên và chấm điểm.
- **Sinh viên:** Tìm kiếm & ghi danh khóa học, học bài giảng, tải tài liệu, nộp bài tập (text/file) và xem điểm.
- **Quản trị viên:** Thống kê hệ thống, khóa/mở khóa tài khoản, phân quyền và quản lý khóa học.

## Hướng dẫn cài đặt & khởi chạy

Yêu cầu máy đã cài **Node.js** và **MongoDB** đang chạy tại `mongodb://127.0.0.1:27017`.

> *(Lưu ý: Lần đầu khởi chạy Backend khi MongoDB trống sẽ tự động tạo dữ liệu mẫu cho các collection `Users`, `Courses`, `Lessons`, `Assignments`, `Enrollments`, `Submissions`; mọi dữ liệu mới tạo sau đó được lưu bền vững qua các lần chạy tiếp theo.)*

### Cách 1: Khởi chạy nhanh bằng file `.bat` (trên Windows)
1. Nhấp đúp vào **`1_Chay_Backend.bat`** (tự cài đặt thư viện nếu thiếu, nạp dữ liệu mẫu lần đầu và chạy Backend tại `http://localhost:5000`).
2. Nhấp đúp vào **`2_Chay_Frontend.bat`** (tự cài đặt thư viện nếu thiếu và chạy Frontend tại `http://localhost:3000`).
3. Mở trình duyệt truy cập: **`http://localhost:3000`**.

### Cách 2: Khởi chạy thủ công bằng Terminal (`npm install` & `npm start`)

1. Tạo file `server/.env` (tham khảo `server/.env.example`):
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/online_classroom_db
JWT_SECRET=your_jwt_secret_key
```

2. Khởi chạy **Backend** (`http://localhost:5000`):
```bash
cd server
npm install
npm start
```

3. Mở terminal mới, khởi chạy **Frontend** (`http://localhost:3000`):
```bash
cd client
npm install
npm start
```

## Tài khoản dùng thử
| Vai trò | Email | Mật khẩu |
| :--- | :--- | :--- |
| Admin | `admin@classroom.edu.vn` | `123456` |
| Giảng viên | `teacher@classroom.edu.vn` | `123456` |
| Sinh viên 1 | `student@classroom.edu.vn` | `123456` |
| Sinh viên 2 | `baopham@classroom.edu.vn` | `123456` |
