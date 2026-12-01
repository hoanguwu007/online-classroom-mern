# HỆ THỐNG LỚP HỌC TRỰC TUYẾN (ONLINE CLASSROOM) - MERN STACK
> **ĐỀ TIỂU LUẬN CUỐI KỲ - MÔN LẬP TRÌNH WEB (MERN STACK)**  


---

## THÔNG TIN NHÓM SINH VIÊN THỰC HIỆN
* **Thành viên 1 (Nhóm trưởng):** Vũ Hoàng Anh — **MSSV:** `1822040470`
* **Thành viên 2:** Phạm La Chí Bảo — **MSSV:** `1822040364`
* **GitHub Repository:** [https://github.com/hoanguwu007](https://github.com/hoanguwu007)
* **Công nghệ sử dụng:** MERN Stack (MongoDB, Express.js, React.js, Node.js), JWT, Tailwind CSS.

---

## 1. GIỚI THIỆU DỰ ÁN
**Online Classroom** là nền tảng quản lý học tập trực tuyến (LMS) hoàn chỉnh được xây dựng trên nền tảng **MERN Stack**, phục vụ 3 nhóm đối tượng người dùng chính: **Quản trị viên (Admin)**, **Giảng viên (Teacher)** và **Sinh viên (Student)**.

Hệ thống cho phép giảng viên tạo khóa học, đăng bài giảng video, tài liệu học tập, giao bài tập và chấm điểm. Sinh viên có thể tìm kiếm, ghi danh các khóa học mở, theo dõi tiến độ, xem bài giảng và nộp bài tập. Quản trị viên theo dõi toàn bộ người dùng, khóa/mở khóa tài khoản và kiểm soát các khóa học vi phạm.

---

## 2. TÍNH NĂNG CỐT LÕI (CORE FEATURES)

### 2.1. Xác thực & Phân quyền (Authentication & Authorization)
* Đăng ký tài khoản và Đăng nhập bảo mật sử dụng **JSON Web Token (JWT)**.
* Mã hóa mật khẩu bảo mật một chiều với **bcryptjs** (salt rounds = 10).
* Phân chia 3 vai trò (Roles) rõ rệt:
  * **Admin (Quản trị viên)**
  * **Teacher (Giảng viên)**
  * **Student (Sinh viên)**
* Kiểm tra trạng thái tài khoản (`isLocked`): Ngăn chặn đăng nhập và thu hồi quyền đối với tài khoản bị khóa.

### 2.2. Chức năng dành cho Giảng viên (Teacher)
* **CRUD Khóa học:** Tạo mới khóa học, cập nhật thông tin (mô tả, danh mục, cấp độ, ảnh bìa), đóng/mở lớp, xóa khóa học.
* **Quản lý Bài giảng (Lessons):** Thêm bài học mới, nhúng video YouTube/URL bài giảng, soạn nội dung lý thuyết, đính kèm tệp tài liệu (PDF, Word, Zip).
* **Quản lý Bài tập (Assignments):** Tạo bài tập cho từng khóa học, đặt thời hạn nộp (due date), thiết lập thang điểm tối đa.
* **Quản lý Ghi danh & Chấm điểm:**
  * Xem danh sách tất cả sinh viên đã ghi danh vào lớp.
  * Xem danh sách bài nộp của sinh viên theo từng bài tập.
  * Tải file bài làm của sinh viên, nhập điểm số và ghi nhận xét đánh giá chi tiết.

### 2.3. Chức năng dành cho Sinh viên (Student)
* **Khám phá Khóa học:** Tìm kiếm khóa học theo từ khóa, lọc theo danh mục (CNTT, Khoa học máy tính, Thiết kế đồ họa...).
* **Ghi danh (Enroll):** Đăng ký tham gia vào các khóa học đang mở chỉ với 1 click.
* **Không gian Lớp học (Classroom):**
  * Theo dõi danh mục bài học, phát video trực tuyến và tải tài liệu đính kèm.
  * Xem danh sách bài tập được giao, thời hạn nộp bài.
* **Nộp bài tập:** Soạn nội dung text / gắn link GitHub và upload tệp đính kèm (Zip, PDF...).
* **Xem kết quả đánh giá:** Xem trực tiếp điểm số và lời nhận xét từ giảng viên ngay khi được chấm.
* **Khóa học của tôi:** Theo dõi danh sách khóa học đã tham gia và tiến độ hoàn thành (progress bar).

### 2.4. Chức năng dành cho Quản trị viên (Admin)
* **Thống kê tổng quan:** Dashboard hiển thị số lượng người dùng, giảng viên, sinh viên, khóa học và tổng số lượt nộp bài.
* **Quản lý Người dùng:** Tìm kiếm, lọc theo vai trò, Khóa/Mở khóa tài khoản ngay tức thì, chuyển đổi vai trò (phân quyền), xóa người dùng.
* **Quản lý Khóa học Hệ thống:** Giám sát toàn bộ khóa học được tạo trên nền tảng, xóa các khóa học không hợp lệ.

---

## 3. KIẾN TRÚC KỸ THUẬT (MERN STACK)

```
OnlineClassroom_Project/
├── 1_Chay_Backend.bat           # File khởi chạy nhanh Backend
├── 2_Chay_Frontend.bat          # File khởi chạy nhanh Frontend
├── 3_Khoi_Tao_Du_Lieu_Mau.bat   # Script nạp dữ liệu mẫu vào MongoDB
├── .gitignore                   # Loại trừ node_modules, .env
├── README.md                    # Tài liệu dự án
│
├── server/                      # BACKEND (Node.js + Express.js + MongoDB)
│   ├── src/
│   │   ├── config/              # Kết nối Database MongoDB Mongoose
│   │   ├── models/              # User, Course, Lesson, Assignment, Submission, Enrollment
│   │   ├── controllers/         # Xử lý logic nghiệp vụ
│   │   ├── routes/              # Định tuyến RESTful API
│   │   ├── middleware/          # JWT Auth, Check Roles, Multer Upload
│   │   ├── seed.js              # Script khởi tạo tài khoản & dữ liệu mẫu
│   │   └── server.js            # Điểm vào chính của Backend
│   ├── uploads/                 # Thư mục lưu trữ tệp tài liệu và bài nộp
│   ├── .env                     # Cấu hình PORT, MONGODB_URI, JWT_SECRET
│   ├── .env.example             # Mẫu cấu hình môi trường
│   └── package.json
│
└── client/                      # FRONTEND (React.js 19 + Vite + Tailwind CSS)
    ├── src/
    │   ├── components/          # Navbar, Footer, ProtectedRoute
    │   ├── context/             # AuthContext (quản lý state đăng nhập tập trung)
    │   ├── services/            # Axios API client cấu hình interceptor
    │   ├── pages/               # HomePage, LoginPage, RegisterPage, CourseDetailPage,
    │   │                        # ClassroomPage, MyCoursesPage, TeacherDashboard, AdminDashboard, ProfilePage
    │   ├── App.jsx              # Cấu hình React Router
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 4. TÀI KHOẢN TRUY CẬP THỬ NGHIỆM (DEMO ACCOUNTS)

Hệ thống đã tích hợp sẵn tính năng **Đăng nhập nhanh 1-Click** tại trang Đăng nhập (`/login`). Dưới đây là thông tin đăng nhập:

| Vai trò (Role) | Email | Mật khẩu | Mô tả |
| :--- | :--- | :--- | :--- |
| **Quản trị viên (Admin)** | `admin@classroom.edu.vn` | `123456` | Toàn quyền quản trị tài khoản, khóa tài khoản, giám sát hệ thống |
| **Giảng viên (Teacher)** | `teacher@classroom.edu.vn` | `123456` | ThS. Nguyễn Văn A - Quản lý lớp học, thêm bài học, chấm điểm |
| **Sinh viên 1 (Student)** | `student@classroom.edu.vn` | `123456` | Vũ Hoàng Anh (1822040470) - Ghi danh học, làm bài tập, xem điểm |
| **Sinh viên 2 (Student)** | `baopham@classroom.edu.vn` | `123456` | Phạm La Chí Bảo (1822040364) - Ghi danh học, làm bài tập, xem điểm |

---

## 5. HƯỚNG DẪN CÀI ĐẶT VÀ KHỞI CHẠY (LOCAL INSTALLATION)

### Cách 1: Khởi chạy nhanh bằng File Batch (Khuyên dùng trên Windows)
1. Đảm bảo dịch vụ **MongoDB** đang chạy trên máy (cổng mặc định `27017`).
2. Nhấp đúp chuột vào file `3_Khoi_Tao_Du_Lieu_Mau.bat` để nạp dữ liệu mẫu ban đầu.
3. Nhấp đúp chuột vào file `1_Chay_Backend.bat` để khởi động máy chủ API (chạy tại `http://localhost:5000`).
4. Nhấp đúp chuột vào file `2_Chay_Frontend.bat` để khởi động giao diện người dùng (chạy tại `http://localhost:3000`).
5. Mở trình duyệt web truy cập: **`http://localhost:3000`**.

### Cách 2: Khởi chạy thủ công bằng Terminal (npm install & npm start)

#### Bước 1: Cấu hình biến môi trường Backend
Tạo file `server/.env` dựa trên `server/.env.example`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/online_classroom_db
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

#### Bước 2: Cài đặt thư viện, nạp dữ liệu mẫu và khởi chạy Backend
```bash
cd server
npm install
npm run seed
npm start
```
Backend sẽ chạy tại `http://localhost:5000`.

#### Bước 3: Cài đặt thư viện và khởi chạy Frontend
Mở một Terminal mới:
```bash
cd client
npm install
npm start
```
Frontend sẽ chạy tại `http://localhost:3000`.


---

## 6. DANH SÁCH RESTFUL API ENDPOINTS CHÍNH

### 6.1. Authentication (`/api/auth`)
* `POST /api/auth/register`: Đăng ký tài khoản mới (Student / Teacher).
* `POST /api/auth/login`: Đăng nhập hệ thống, trả về JWT Token và thông tin user.
* `GET /api/auth/me`: Lấy thông tin tài khoản đang đăng nhập (Bearer Token).
* `PUT /api/auth/update-profile`: Cập nhật tên, ảnh đại diện, đổi mật khẩu.

### 6.2. Courses (`/api/courses`)
* `GET /api/courses`: Lấy danh sách khóa học (hỗ trợ tìm kiếm theo từ khóa & danh mục).
* `GET /api/courses/:id`: Lấy chi tiết khóa học, danh sách bài học và bài tập.
* `GET /api/courses/teacher/my-courses`: Giảng viên lấy danh sách các lớp học do mình phụ trách.
* `POST /api/courses`: Giảng viên tạo khóa học mới.
* `PUT /api/courses/:id`: Giảng viên/Admin cập nhật khóa học.
* `DELETE /api/courses/:id`: Giảng viên/Admin xóa khóa học.

### 6.3. Lessons (`/api/lessons`)
* `GET /api/lessons/course/:courseId`: Lấy tất cả bài học trong khóa học.
* `GET /api/lessons/:id`: Xem chi tiết 1 bài học.
* `POST /api/lessons`: Giảng viên thêm bài học mới (hỗ trợ upload tài liệu file).
* `PUT /api/lessons/:id`: Giảng viên cập nhật bài học.
* `DELETE /api/lessons/:id`: Giảng viên xóa bài học.

### 6.4. Assignments & Submissions (`/api/assignments` & `/api/submissions`)
* `GET /api/assignments/course/:courseId`: Lấy danh sách bài tập của khóa học.
* `POST /api/assignments`: Giảng viên giao bài tập mới (đặt hạn nộp, thang điểm).
* `POST /api/submissions`: Sinh viên nộp bài tập (hỗ trợ nội dung ghi chú & upload tệp đính kèm).
* `GET /api/submissions/assignment/:assignmentId`: Giảng viên xem toàn bộ bài nộp của sinh viên.
* `GET /api/submissions/my/:assignmentId`: Sinh viên xem bài nộp của chính mình.
* `PUT /api/submissions/:id/grade`: Giảng viên chấm điểm và nhập nhận xét đánh giá.

### 6.5. Enrollments (`/api/enrollments`)
* `POST /api/enrollments/:courseId`: Sinh viên ghi danh vào khóa học.
* `GET /api/enrollments/my-courses`: Sinh viên xem danh sách các lớp học đã tham gia.
* `GET /api/enrollments/course/:courseId/students`: Giảng viên xem danh sách sinh viên ghi danh trong lớp.

### 6.6. Admin (`/api/admin`)
* `GET /api/admin/stats`: Lấy số liệu thống kê toàn hệ thống.
* `GET /api/admin/users`: Xem danh sách tất cả người dùng (hỗ trợ lọc vai trò, tìm kiếm).
* `PUT /api/admin/users/:id/toggle-lock`: Khóa hoặc mở khóa tài khoản người dùng.
* `PUT /api/admin/users/:id/role`: Cập nhật phân quyền vai trò người dùng.
* `DELETE /api/admin/users/:id`: Xóa tài khoản người dùng khỏi hệ thống.

---
