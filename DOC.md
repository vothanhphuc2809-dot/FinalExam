# DỰ ÁN KẾT THÚC MÔN NODEJS & REACT NATIVE

## 1. Thông tin dự án

- Tên dự án: PHÚC CLINIC – SMART HEALTH
- Chủ đề 29: Clinic Booking – Phòng khám
- Sinh viên: Võ Thành Phúc
- Lớp: Bổ sung sau
- MSSV: Bổ sung sau

## 2. Mô tả bài toán

Xây dựng hệ thống quản lý phòng khám và đặt lịch khám
trực tuyến trên Website và Android.

Hệ thống giúp bệnh nhân chủ động đặt lịch khám,
giảm thời gian chờ đợi và giúp nhân viên phòng khám
quản lý lịch hẹn hiệu quả.

## 3. Vai trò người dùng

### Quản trị viên
- Quản lý chuyên khoa.
- Quản lý bác sĩ.
- Quản lý lịch làm việc.
- Quản lý bệnh nhân.
- Quản lý phiếu hẹn.
- Thống kê hoạt động phòng khám.

### Bệnh nhân
- Đăng ký và đăng nhập.
- Tìm kiếm chuyên khoa và bác sĩ.
- Đặt lịch khám.
- Thay đổi hoặc hủy lịch hẹn.
- Xem số thứ tự khám.
- Xem lịch sử cuộc hẹn.

## 4. Luồng hoạt động

Bệnh nhân đăng nhập Android, chọn chuyên khoa,
bác sĩ và thời gian khám.

Backend kiểm tra lịch trống và lưu phiếu hẹn
vào MongoDB.

Quản trị viên xác nhận lịch hẹn trên Website.

Bệnh nhân theo dõi số thứ tự và trạng thái
cuộc hẹn trên Android.

## 5. Công nghệ sử dụng

- Backend: NodeJS, Express.
- Website: Pug, HTML, CSS, JavaScript.
- Mobile: React Native, Expo.
- Database: MongoDB Atlas.
- Authentication: JWT, bcrypt.
- API Testing: Postman.
- Hosting: Render.
- Quản lý mã nguồn: GitHub.

## 6. Thiết kế cơ sở dữ liệu

### Users
- _id
- fullName
- email
- password
- role

### Specialties
- _id
- name
- description

### Doctors
- _id
- fullName
- specialtyId
- experience
- description
- image

### Patients
- _id
- userId
- fullName
- phone

### Schedules
- _id
- doctorId
- date
- startTime
- endTime
- capacity

### Appointments
- _id
- patientId
- doctorId
- scheduleId
- queueNumber
- reason
- status
- createdAt

## 7. Trạng thái lịch hẹn

- pending: Chờ xác nhận.
- confirmed: Đã xác nhận.
- checked-in: Đã tiếp nhận.
- completed: Hoàn thành.
- cancelled: Đã hủy.

## 8. Thiết kế REST API dự kiến

| Method | Endpoint | Chức năng |
|---|---|---|
| POST | /api/auth/register | Đăng ký |
| POST | /api/auth/login | Đăng nhập |
| GET | /api/profile | Xem hồ sơ |
| PUT | /api/profile | Cập nhật hồ sơ |
| GET | /api/specialties | Danh sách chuyên khoa |
| POST | /api/specialties | Thêm chuyên khoa |
| GET | /api/specialties/:id | Chi tiết chuyên khoa |
| PUT | /api/specialties/:id | Sửa chuyên khoa |
| DELETE | /api/specialties/:id | Xóa chuyên khoa |
| GET | /api/doctors | Danh sách bác sĩ |
| POST | /api/doctors | Thêm bác sĩ |
| GET | /api/doctors/:id | Chi tiết bác sĩ |
| PUT | /api/doctors/:id | Sửa bác sĩ |
| DELETE | /api/doctors/:id | Xóa bác sĩ |
| GET | /api/schedules | Danh sách lịch khám |
| POST | /api/schedules | Thêm lịch khám |
| GET | /api/schedules/:id | Chi tiết lịch khám |
| PUT | /api/schedules/:id | Sửa lịch khám |
| DELETE | /api/schedules/:id | Xóa lịch khám |
| GET | /api/appointments | Danh sách lịch hẹn |
| POST | /api/appointments | Đặt lịch khám |
| GET | /api/appointments/:id | Chi tiết lịch hẹn |
| PUT | /api/appointments/:id | Đổi lịch hẹn |
| DELETE | /api/appointments/:id | Hủy lịch hẹn |
| PATCH | /api/appointments/:id/status | Cập nhật trạng thái |
| GET | /api/dashboard | Thống kê |

## 9. Kiến trúc hệ thống

Website và Android sử dụng chung REST API.

Website / Android
        |
        v
NodeJS - Express - MVC
        |
        v
MongoDB Atlas

## 10. Bảo mật hệ thống

- Mật khẩu được băm bằng bcrypt.
- Xác thực bằng JWT.
- Phân quyền quản trị viên và bệnh nhân.
- Kiểm tra dữ liệu đầu vào.
- Bệnh nhân chỉ được truy cập lịch hẹn của mình.
- Không công khai thông tin kết nối MongoDB.
- Sử dụng dữ liệu bệnh nhân giả lập.

## 11. Thiết kế giao diện

Website:
- Đăng nhập.
- Dashboard.
- Quản lý chuyên khoa.
- Quản lý bác sĩ.
- Quản lý lịch khám.
- Quản lý bệnh nhân.
- Quản lý lịch hẹn.

Android:
- Đăng nhập và đăng ký.
- Trang chủ.
- Chuyên khoa.
- Danh sách bác sĩ.
- Chi tiết bác sĩ.
- Đặt lịch khám.
- Lịch hẹn cá nhân.
- Hồ sơ cá nhân.

Phong cách thiết kế:
- Xanh ngọc, xanh dương và tím gradient.
- Giao diện hiện đại, responsive.
- Thương hiệu PHÚC CLINIC.
- Designed by Võ Thành Phúc.

## 12. Kế hoạch thực hiện

1. Phân tích và thiết kế hệ thống.
2. Xây dựng Backend theo MVC.
3. Kết nối MongoDB.
4. Xây dựng REST API.
5. Kiểm thử bằng Postman.
6. Xây dựng Website.
7. Xây dựng ứng dụng Android.
8. Tích hợp hai nền tảng.
9. Triển khai trên Render.
10. Build APK và hoàn thiện tài liệu.
