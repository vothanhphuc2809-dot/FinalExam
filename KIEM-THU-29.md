# PHÚC CLINIC – SMART HEALTH

# TÀI LIỆU KIỂM THỬ REST API

## 1. Thông tin sinh viên

| Nội dung | Thông tin |
|---|---|
| Họ và tên | Võ Thành Phúc |
| Mã sinh viên | CDCNTT18A22 |
| Lớp | CDCNTT18A |
| Môn học | NodeJS & React Native |
| Chủ đề | 29 – Clinic Booking |
| Tên dự án | PHÚC CLINIC – SMART HEALTH |
| Công cụ kiểm thử | Postman |

## 2. Mục tiêu kiểm thử

- Kiểm tra hoạt động của REST API.
- Kiểm tra chức năng đăng ký và đăng nhập.
- Kiểm tra xác thực JWT.
- Kiểm tra phân quyền người dùng.
- Kiểm tra chức năng quản lý chuyên khoa.
- Kiểm tra chức năng quản lý bác sĩ.
- Kiểm tra chức năng quản lý lịch khám.
- Kiểm tra đặt lịch, đổi lịch và hủy lịch.
- Kiểm tra trạng thái tiếp nhận bệnh nhân.
- Kiểm tra lịch sử cuộc hẹn.
- Kiểm tra tính đồng bộ dữ liệu giữa Website và Android.

## 3. Đường dẫn dự án

| Thành phần | Đường dẫn |
|---|---|
| GitHub | [Mã nguồn](https://github.com/vothanhphuc2809-dot/FinalExam) |
| Website | [PHÚC CLINIC](https://finalexam-gkag.onrender.com/login) |
| Expo | [Expo Project](https://expo.dev/accounts/thanhphuc79/projects/mobile) |
| Android APK | [Tải ứng dụng Android](https://expo.dev/accounts/thanhphuc79/projects/mobile/builds/7fe40763-15c7-427f-8ccf-0f65522b8dba) |
| Postman Collection | [Collection](./PHUC-CLINIC.postman_collection.json) |
| Postman Environment | [Environment](./PHUC-CLINIC.postman_environment.json) |
| Tài liệu dự án | [DOC.md](./DOC.md) |
| Hướng dẫn sử dụng | [README.md](./README.md) |
| Video Demo | [🎬 XEM VIDEO DEMO PHÚC CLINIC](https://drive.google.com/file/d/1OsjUw1TQBokOdAVOOVMuwSNt2cl0UWY3/view?usp=sharing) |

## 4. Môi trường kiểm thử

### Backend

- NodeJS
- ExpressJS
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs
- Render

### Công cụ

- Postman
- Visual Studio Code
- Google Chrome
- Expo Go
- Android

### Base URL

```text
https://finalexam-gkag.onrender.com/api
```

### Localhost

```text
http://localhost:3000/api
```

## 5. Cấu hình biến môi trường Postman

| Biến | Chức năng |
|---|---|
| base_url | Địa chỉ REST API |
| admin_email | Email quản trị viên |
| admin_password | Mật khẩu quản trị viên |
| patient_email | Email bệnh nhân |
| patient_password | Mật khẩu bệnh nhân |
| admin_token | JWT quản trị viên |
| patient_token | JWT bệnh nhân |
| specialty_id | ID chuyên khoa |
| doctor_id | ID bác sĩ |
| schedule_id | ID lịch khám |
| new_schedule_id | ID lịch khám thay thế |
| appointment_id | ID phiếu hẹn |
| exam_date | Ngày khám định dạng YYYY-MM-DD |

Thông tin mật khẩu và token chỉ được cấu hình
trong môi trường kiểm thử cá nhân.

## 6. Danh sách 24 yêu cầu kiểm thử API

| STT | Chức năng | Method | Endpoint | HTTP mong đợi |
|---|---|---|---|---|
| 01 | Đăng nhập bệnh nhân | POST | /auth/login | 200 |
| 02 | Đăng ký bệnh nhân | POST | /auth/register | 201 |
| 03 | Danh sách chuyên khoa | GET | /specialties | 200 |
| 04 | Chi tiết chuyên khoa | GET | /specialties/:id | 200 |
| 05 | Danh sách bác sĩ | GET | /doctors | 200 |
| 06 | Chi tiết bác sĩ | GET | /doctors/:id | 200 |
| 07 | Danh sách lịch khám | GET | /schedules | 200 |
| 08 | Hồ sơ bệnh nhân | GET | /profile | 200 |
| 09 | Danh sách phiếu hẹn | GET | /appointments | 200 |
| 10 | Đặt lịch khám | POST | /appointments | 201 |
| 11 | Chi tiết phiếu hẹn | GET | /appointments/:id | 200 |
| 12 | Đổi lịch khám | PUT | /appointments/:id | 200 |
| 13 | Hủy lịch khám | DELETE | /appointments/:id | 200 |
| 14 | Xác nhận lịch hẹn | PATCH | /appointments/:id/status | 200 |
| 15 | Thêm chuyên khoa | POST | /specialties | 201 |
| 16 | Thêm bác sĩ | POST | /doctors | 201 |
| 17 | Đăng nhập Admin | POST | /auth/login | 200 |
| 18 | Tiếp nhận bệnh nhân | PATCH | /appointments/:id/status | 200 |
| 19 | Hoàn thành khám | PATCH | /appointments/:id/status | 200 |
| 20 | Lịch sử hoàn thành | GET | /appointments?status=completed | 200 |
| 21 | Kiểm tra phân quyền | GET | /dashboard | 403 |
| 22 | Lịch sử đã hủy | GET | /appointments?status=cancelled | 200 |
| 23 | Tạo ca khám thứ nhất | POST | /schedules | 201 |
| 24 | Tạo ca khám thứ hai | POST | /schedules | 201 |

## 7. Hướng dẫn sử dụng Postman

### Bước 1. Import Collection

Mở Postman, chọn Import và chọn tệp:

```text
PHUC-CLINIC.postman_collection.json
```

### Bước 2. Import Environment

Chọn Import và chọn tệp:

```text
PHUC-CLINIC.postman_environment.json
```

### Bước 3. Chọn môi trường

Chọn môi trường PHUC CLINIC - SMART HEALTH.

Điền email và mật khẩu của tài khoản kiểm thử.

Điền exam_date bằng một ngày trong tương lai
theo định dạng YYYY-MM-DD.

### Bước 4. Chuẩn bị dữ liệu

Sử dụng cơ sở dữ liệu thử nghiệm và tài khoản
quản trị được cấp quyền.

Thực hiện theo thứ tự:

- API 17 – Đăng nhập quản trị viên.
- API 15 – Thêm chuyên khoa.
- API 16 – Thêm bác sĩ.
- API 23 – Tạo ca khám thứ nhất.
- API 24 – Tạo ca khám thứ hai.

Collection tự động lưu token và các ID tương ứng.

### Bước 5. Kiểm thử bệnh nhân

- API 02 – Đăng ký nếu chưa có tài khoản.
- API 01 – Đăng nhập bệnh nhân.
- API 03 đến API 09 – Kiểm tra dữ liệu.
- API 10 – Đặt lịch khám.
- API 11 – Xem chi tiết phiếu.
- API 12 – Đổi lịch.
- API 11 – Kiểm tra lại giờ khám.

### Bước 6. Kiểm thử quy trình tiếp nhận

- API 14 – Xác nhận phiếu hẹn.
- API 18 – Tiếp nhận bệnh nhân.
- API 19 – Hoàn thành khám.
- API 20 – Kiểm tra lịch sử hoàn thành.

### Bước 7. Kiểm thử hủy lịch

- API 10 – Tạo một phiếu hẹn mới.
- API 13 – Hủy phiếu hẹn.
- API 22 – Kiểm tra danh sách đã hủy.

### Bước 8. Kiểm thử phân quyền

Chạy API 21 bằng token bệnh nhân.

Kết quả mong đợi là HTTP 403 vì bệnh nhân
không có quyền truy cập Dashboard quản trị.

Không chạy toàn bộ Collection theo thứ tự số
vì các yêu cầu có sự phụ thuộc dữ liệu.

## 8. Kiểm thử trạng thái phiếu hẹn

| Trạng thái | Ý nghĩa |
|---|---|
| pending | Chờ xác nhận |
| confirmed | Đã xác nhận |
| checked-in | Đã tiếp nhận |
| completed | Hoàn thành |
| cancelled | Đã hủy |

### Sơ đồ quy trình

```mermaid
flowchart TD
    A[Đặt lịch khám] --> B[Chờ xác nhận]
    B --> C[Đã xác nhận]
    C --> D[Đã tiếp nhận]
    D --> E[Hoàn thành]
    B --> F[Đã hủy]
    C --> F
    B --> G[Đổi lịch]
    C --> G
    G --> B
```

## 9. Kịch bản kiểm thử nghiệp vụ

| Mã | Kịch bản | Kết quả mong đợi |
|---|---|---|
| TC01 | Đăng nhập đúng thông tin | Nhận JWT |
| TC02 | Đăng nhập sai mật khẩu | Từ chối đăng nhập |
| TC03 | Đăng ký email trùng | Báo tài khoản đã tồn tại |
| TC04 | Bệnh nhân truy cập Dashboard | HTTP 403 |
| TC05 | Không gửi token | HTTP 401 |
| TC06 | Đặt lịch hợp lệ | Tạo phiếu và cấp số thứ tự |
| TC07 | Đặt trùng ca khám | Từ chối đặt trùng |
| TC08 | Đặt lịch đã đầy | Từ chối đặt lịch |
| TC09 | Đặt lịch đã qua | Báo thời gian không hợp lệ |
| TC10 | Đổi sang ca còn chỗ | Cập nhật lịch khám |
| TC11 | Hủy phiếu đang chờ | Chuyển sang đã hủy |
| TC12 | Xác nhận phiếu hẹn | Chuyển sang đã xác nhận |
| TC13 | Tiếp nhận bệnh nhân | Chuyển sang đã tiếp nhận |
| TC14 | Hoàn thành khám | Chuyển sang hoàn thành |
| TC15 | Hủy phiếu đã hoàn thành | Từ chối thao tác |
| TC16 | Xem lịch sử | Hiển thị phiếu của bệnh nhân |
| TC17 | Bệnh nhân xem phiếu người khác | Từ chối truy cập |
| TC18 | Thêm bác sĩ hợp lệ | Lưu dữ liệu thành công |
| TC19 | Xóa chuyên khoa đang có bác sĩ | Từ chối xóa |
| TC20 | Kiểm tra đồng bộ Web và Android | Dữ liệu thống nhất sau khi tải lại |

## 10. Mã HTTP sử dụng

| HTTP | Ý nghĩa |
|---|---|
| 200 | Xử lý thành công |
| 201 | Tạo dữ liệu thành công |
| 400 | Dữ liệu không hợp lệ |
| 401 | Chưa xác thực |
| 403 | Không đủ quyền |
| 404 | Không tìm thấy dữ liệu |
| 409 | Xung đột dữ liệu |
| 429 | Vượt giới hạn yêu cầu |
| 500 | Lỗi máy chủ |

## 11. Bảo mật

- Xác thực người dùng bằng JWT.
- Băm mật khẩu bằng bcryptjs.
- Phân quyền quản trị viên và bệnh nhân.
- Kiểm tra dữ liệu đầu vào.
- Giới hạn yêu cầu xác thực.
- Không công khai JWT.
- Không công khai mật khẩu thật.
- Không đưa tệp .env lên GitHub.
- Sử dụng dữ liệu bệnh nhân giả lập.

## 12. Minh chứng kiểm thử

### 12.1. Hình ảnh minh chứng

| Nội dung | Số lượng |
|---|---:|
| Cấu hình môi trường | 1 |
| Kiểm thử Postman | 17 |
| Website quản trị | 8 |
| Ứng dụng Android | 8 |
| Tổng cộng | **34** |

[📷 Xem toàn bộ 34 ảnh minh chứng tại README.md](./README.md)

### 12.2. Tài liệu kiểm thử API

- [Postman Collection – 24 yêu cầu](./PHUC-CLINIC.postman_collection.json)
- [Postman Environment](./PHUC-CLINIC.postman_environment.json)
- [Tài liệu phân tích và thiết kế hệ thống](./DOC.md)

Các mã HTTP và kịch bản trong tài liệu là kết quả
mong đợi để đối chiếu khi thực hiện kiểm thử.

### 12.3. Video demo sản phẩm

| Thông tin | Nội dung |
|---|---|
| Sinh viên | Võ Thành Phúc |
| MSSV | CDCNTT18A22 |
| Lớp | CDCNTT18A |
| Chủ đề | 29 – Clinic Booking |
| Tên dự án | PHÚC CLINIC – SMART HEALTH |
| Nền tảng | Website và Android |
| Video | [🎬 XEM VIDEO DEMO](https://drive.google.com/file/d/1OsjUw1TQBokOdAVOOVMuwSNt2cl0UWY3/view?usp=sharing) |

Bộ Collection mở rộng gồm 24 yêu cầu.
Các mã HTTP và kịch bản trong tài liệu này
là kết quả mong đợi để đối chiếu khi chạy thử.

## 13. Kết luận

Tài liệu kiểm thử được xây dựng nhằm đánh giá
các chức năng quản lý phòng khám, đặt lịch trực tuyến,
phân quyền người dùng và xử lý phiếu hẹn.

Postman Collection và Environment hỗ trợ thực hiện
lại các yêu cầu API, quản lý biến môi trường và
kiểm tra phản hồi của hệ thống.

---

**PHÚC CLINIC – SMART HEALTH**

**Sinh viên thực hiện: Võ Thành Phúc**

**MSSV: CDCNTT18A22**

**Lớp: CDCNTT18A**
