<div align="center">

# 🏥 PHÚC CLINIC – SMART HEALTH

## HỆ THỐNG QUẢN LÝ PHÒNG KHÁM VÀ ĐẶT LỊCH KHÁM TRỰC TUYẾN

### DỰ ÁN KẾT THÚC MÔN NODEJS & REACT NATIVE

![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)

**Chăm sóc tận tâm – Đặt lịch dễ dàng – Quản lý thông minh**

</div>

---

# 1. THÔNG TIN SINH VIÊN

| Nội dung | Thông tin |
|---|---|
| Họ và tên | **Võ Thành Phúc** |
| Mã số sinh viên | **CDCNTT18A22** |
| Lớp | **CDCNTT18A** |
| Môn học | NodeJS & React Native |
| Chủ đề | 29 – Clinic Booking |
| Tên dự án | PHÚC CLINIC – SMART HEALTH |
| Loại dự án | Website + REST API + Android |
| Hình thức | Dự án cá nhân |
| Năm thực hiện | 2026 |

---

# 2. GIỚI THIỆU DỰ ÁN

PHÚC CLINIC – SMART HEALTH là hệ thống quản lý phòng khám và đặt lịch khám trực tuyến, được xây dựng nhằm hỗ trợ phòng khám trong quá trình quản lý hoạt động tiếp nhận bệnh nhân.

Hệ thống gồm ba thành phần chính:

- Website quản trị dành cho quản trị viên.
- Backend cung cấp REST API.
- Ứng dụng Android dành cho bệnh nhân.

Bệnh nhân có thể tìm kiếm bác sĩ, xem thông tin chuyên khoa, lựa chọn thời gian khám, đặt lịch trực tuyến và theo dõi phiếu hẹn cá nhân.

Quản trị viên có thể quản lý chuyên khoa, bác sĩ, bệnh nhân, lịch làm việc, phiếu hẹn và trạng thái tiếp nhận thông qua Website.

Website và ứng dụng Android sử dụng chung Backend NodeJS, Express và cơ sở dữ liệu MongoDB Atlas.

## 2.1. Mục tiêu dự án

- Tin học hóa quy trình quản lý phòng khám.
- Hỗ trợ bệnh nhân chủ động đặt lịch khám.
- Giảm thời gian chờ đợi tại phòng khám.
- Hỗ trợ quản lý lịch làm việc của bác sĩ.
- Quản lý tập trung thông tin bệnh nhân.
- Hạn chế tình trạng đặt trùng lịch.
- Theo dõi trạng thái xử lý phiếu hẹn.
- Đồng bộ dữ liệu giữa Website và Android.
- Áp dụng kiến thức NodeJS và React Native vào thực tế.

## 2.2. Đối tượng sử dụng

- Quản trị viên phòng khám.
- Bệnh nhân có nhu cầu đặt lịch khám trực tuyến.

## 2.3. Phạm vi dự án

Dự án sử dụng dữ liệu giả lập phục vụ mục đích học tập và kiểm thử.

Hệ thống tập trung vào nghiệp vụ quản lý phòng khám, đặt lịch, tiếp nhận và theo dõi cuộc hẹn.

---

# 3. ĐƯỜNG DẪN SẢN PHẨM

| STT | Thành phần | Đường dẫn |
|---|---|---|
| 01 | GitHub | [Mã nguồn dự án](https://github.com/vothanhphuc2809-dot/FinalExam) |
| 02 | Website Admin | [Truy cập PHÚC CLINIC](https://finalexam-gkag.onrender.com/login) |
| 03 | Backend Render | [Backend trực tuyến](https://finalexam-gkag.onrender.com) |
| 04 | Expo Project | [Dự án Expo](https://expo.dev/accounts/thanhphuc79/projects/mobile) |
| 05 | Android APK | [Tải ứng dụng Android](https://expo.dev/accounts/thanhphuc79/projects/mobile/builds/7fe40763-15c7-427f-8ccf-0f65522b8dba) |
| 06 | Tài liệu phân tích | [DOC.md](./DOC.md) |
| 07 | Postman Collection | [Bộ 24 yêu cầu API](./PHUC-CLINIC.postman_collection.json) |
| 08 | Postman Environment | [Biến môi trường Postman](./PHUC-CLINIC.postman_environment.json) |
| 09 | Tài liệu kiểm thử | [KIEM-THU-29.md](./KIEM-THU-29.md) |
| 10 | Video Demo | [🎬 Xem video demo PHÚC CLINIC](https://drive.google.com/file/d/1bupRXn9q4rbtmLOg7ZFCYG77CP1_lOcn/view?usp=sharing) |

> Website sử dụng dịch vụ Render. Lần truy cập đầu tiên có thể cần chờ máy chủ khởi động.

---

# 4. YÊU CẦU NGHIỆP VỤ CHỦ ĐỀ 29

## 4.1. Website quản trị

- Quản lý chuyên khoa.
- Quản lý bác sĩ.
- Quản lý lịch làm việc của bác sĩ.
- Quản lý thông tin bệnh nhân.
- Quản lý phiếu hẹn.
- Xác nhận lịch khám.
- Cập nhật trạng thái tiếp nhận.
- Theo dõi hoạt động phòng khám.

## 4.2. Ứng dụng Android

- Đăng ký và đăng nhập.
- Xem thông tin chuyên khoa.
- Xem danh sách bác sĩ.
- Xem chi tiết bác sĩ.
- Đặt lịch khám.
- Đổi lịch khám.
- Hủy lịch hẹn.
- Xem số thứ tự.
- Xem lịch sử cuộc hẹn.
- Quản lý hồ sơ cá nhân.

## 4.3. Backend REST API

- Cung cấp API dùng chung cho Website và Android.
- Kết nối cơ sở dữ liệu MongoDB Atlas.
- Xác thực người dùng bằng JWT.
- Phân quyền quản trị viên và bệnh nhân.
- Kiểm tra dữ liệu đầu vào.
- Xử lý lỗi tập trung.
- Kiểm soát số lượng bệnh nhân trong từng ca khám.
- Xử lý nghiệp vụ đặt, đổi và hủy lịch khám.

---

# 5. CÔNG NGHỆ SỬ DỤNG

| Công nghệ | Vai trò |
|---|---|
| NodeJS | Xây dựng máy chủ Backend |
| ExpressJS | Xây dựng Website và REST API |
| MongoDB Atlas | Lưu trữ dữ liệu trực tuyến |
| Mongoose | Xây dựng Model và thao tác dữ liệu |
| React Native | Phát triển ứng dụng di động |
| Expo | Chạy và kiểm thử ứng dụng |
| EAS Build | Đóng gói ứng dụng Android |
| Pug | Xây dựng giao diện Website |
| HTML | Cấu trúc giao diện |
| CSS | Thiết kế giao diện |
| JavaScript | Xử lý nghiệp vụ |
| Axios | Gửi yêu cầu HTTP từ Android |
| JWT | Xác thực người dùng |
| bcryptjs | Băm mật khẩu |
| Expo SecureStore | Lưu token trên thiết bị |
| Helmet | Thiết lập các tiêu đề bảo mật HTTP |
| Express Rate Limit | Giới hạn yêu cầu xác thực |
| Postman | Kiểm thử REST API |
| Render | Triển khai Backend |
| GitHub | Quản lý mã nguồn |
| Visual Studio Code | Môi trường lập trình |

---

# 6. KIẾN TRÚC HỆ THỐNG

## 6.1. Sơ đồ kiến trúc tổng thể

```mermaid
flowchart TD
    A[Website quản trị] --> C[NodeJS Express]
    B[Ứng dụng Android] --> C
    C --> D[Routes]
    D --> E[Middleware xác thực]
    E --> F[Controllers]
    F --> G[Models Mongoose]
    G --> H[(MongoDB Atlas)]
    H --> G
    G --> F
    F --> I[Phản hồi JSON]
    I --> A
    I --> B
```

## 6.2. Mô hình MVC

| Thành phần | Chức năng |
|---|---|
| Model | Định nghĩa cấu trúc và thao tác dữ liệu |
| View | Hiển thị giao diện Website bằng Pug |
| Controller | Xử lý yêu cầu và nghiệp vụ |
| Routes | Điều hướng các yêu cầu |
| Middleware | Xác thực, phân quyền và xử lý lỗi |
| Config | Cấu hình kết nối cơ sở dữ liệu |
| Public | Chứa CSS và JavaScript phía Website |

## 6.3. Nguyên lý hoạt động

1. Người dùng thực hiện thao tác trên Website hoặc Android.
2. Giao diện gửi yêu cầu đến Backend.
3. Routes tiếp nhận yêu cầu.
4. Middleware kiểm tra xác thực và quyền truy cập.
5. Controller xử lý nghiệp vụ.
6. Model truy vấn hoặc cập nhật MongoDB.
7. Backend trả kết quả về giao diện.
8. Giao diện cập nhật dữ liệu cho người dùng.

---

# 7. PHÂN QUYỀN NGƯỜI DÙNG

## 7.1. Quản trị viên – Admin

- Đăng nhập hệ thống.
- Xem Dashboard.
- Quản lý chuyên khoa.
- Quản lý bác sĩ.
- Quản lý bệnh nhân.
- Quản lý lịch khám.
- Quản lý phiếu hẹn.
- Xác nhận lịch hẹn.
- Tiếp nhận bệnh nhân.
- Hoàn thành quá trình khám.
- Cập nhật hồ sơ cá nhân.

## 7.2. Bệnh nhân – Patient

- Đăng ký tài khoản.
- Đăng nhập ứng dụng.
- Xem thông tin bác sĩ.
- Xem chuyên khoa và lịch khám.
- Đặt lịch khám trực tuyến.
- Theo dõi phiếu hẹn cá nhân.
- Theo dõi số thứ tự khám.
- Hủy phiếu hẹn hợp lệ.
- Cập nhật hồ sơ.
- Đăng xuất.

## 7.3. Bảng phân quyền API

| Chức năng | Admin | Patient |
|---|:---:|:---:|
| Đăng nhập | ✅ | ✅ |
| Xem và sửa hồ sơ cá nhân | ✅ | ✅ |
| Xem Dashboard quản trị | ✅ | ❌ |
| Xem danh sách chuyên khoa | ✅ | ✅ |
| Thêm, sửa, xóa chuyên khoa | ✅ | ❌ |
| Xem danh sách bác sĩ | ✅ | ✅ |
| Thêm, sửa, xóa bác sĩ | ✅ | ❌ |
| Xem lịch khám | ✅ | ✅ |
| Quản lý ca khám | ✅ | ❌ |
| Xem danh sách bệnh nhân | ✅ | ❌ |
| Đặt lịch bằng hồ sơ bệnh nhân | ❌ | ✅ |
| Xem toàn bộ phiếu hẹn | ✅ | ❌ |
| Xem phiếu hẹn cá nhân | — | ✅ |
| Đổi lịch hợp lệ | ✅ | ✅ |
| Hủy phiếu hẹn hợp lệ | ✅ | ✅ |
| Xác nhận lịch khám | ✅ | ❌ |
| Tiếp nhận bệnh nhân | ✅ | ❌ |
| Hoàn thành khám | ✅ | ❌ |

Bệnh nhân chỉ được truy cập các phiếu hẹn thuộc hồ sơ của mình.

---

# 8. CƠ SỞ DỮ LIỆU MONGODB

## 8.1. Danh sách Collection

| STT | Collection | Chức năng |
|---|---|---|
| 01 | users | Quản lý tài khoản |
| 02 | specialties | Quản lý chuyên khoa |
| 03 | doctors | Quản lý bác sĩ |
| 04 | patients | Quản lý bệnh nhân |
| 05 | schedules | Quản lý lịch làm việc |
| 06 | appointments | Quản lý phiếu hẹn |

## 8.2. Sơ đồ quan hệ dữ liệu

```mermaid
erDiagram
    USERS ||--o| PATIENTS : "có hồ sơ"
    SPECIALTIES ||--o{ DOCTORS : "gồm"
    DOCTORS ||--o{ SCHEDULES : "có lịch"
    DOCTORS ||--o{ APPOINTMENTS : "phụ trách"
    PATIENTS ||--o{ APPOINTMENTS : "đặt"
    SCHEDULES ||--o{ APPOINTMENTS : "tiếp nhận"
```

## 8.3. Các trường dữ liệu chính

### Users

| Trường | Ý nghĩa |
|---|---|
| _id | Mã tài khoản |
| fullName | Họ tên |
| email | Email đăng nhập |
| role | Vai trò người dùng |

### Specialties

| Trường | Ý nghĩa |
|---|---|
| _id | Mã chuyên khoa |
| name | Tên chuyên khoa |
| description | Mô tả |
| icon | Biểu tượng |

### Doctors

| Trường | Ý nghĩa |
|---|---|
| _id | Mã bác sĩ |
| fullName | Họ tên bác sĩ |
| specialtyId | Chuyên khoa |
| experience | Số năm kinh nghiệm |
| description | Thông tin giới thiệu |
| image | Hình ảnh |
| fee | Chi phí khám |
| active | Trạng thái hoạt động |

### Patients

| Trường | Ý nghĩa |
|---|---|
| _id | Mã bệnh nhân |
| userId | Tài khoản liên kết |
| fullName | Họ tên |
| phone | Số điện thoại |
| address | Địa chỉ |

### Schedules

| Trường | Ý nghĩa |
|---|---|
| _id | Mã lịch khám |
| doctorId | Bác sĩ phụ trách |
| date | Ngày khám |
| startTime | Giờ bắt đầu |
| endTime | Giờ kết thúc |
| capacity | Số lượng tối đa |
| bookedCount | Số lượt đã đặt |
| active | Trạng thái hoạt động |

### Appointments

| Trường | Ý nghĩa |
|---|---|
| _id | Mã phiếu hẹn |
| patientId | Mã bệnh nhân |
| doctorId | Mã bác sĩ |
| scheduleId | Mã lịch khám |
| queueNumber | Số thứ tự |
| reason | Lý do khám |
| status | Trạng thái phiếu |
| note | Ghi chú |
| createdAt | Thời gian tạo |
| updatedAt | Thời gian cập nhật |

---

# 9. QUY TRÌNH NGHIỆP VỤ

## 9.1. Quy trình đặt lịch khám

```mermaid
flowchart TD
    A[Đăng nhập] --> B[Chọn bác sĩ]
    B --> C[Chọn ca khám]
    C --> D[Nhập lý do khám]
    D --> E{Ca khám hợp lệ?}
    E -->|Không| F[Thông báo lỗi]
    F --> C
    E -->|Có| G[Tạo phiếu hẹn]
    G --> H[Cấp số thứ tự]
    H --> I[Chờ xác nhận]
```

## 9.2. Quy trình xử lý phiếu hẹn

```mermaid
flowchart TD
    A[Chờ xác nhận] --> B[Đã xác nhận]
    B --> C[Đã tiếp nhận]
    C --> D[Hoàn thành]
    A --> E[Đã hủy]
    B --> E
    A --> F[Đổi ca khám]
    B --> F
    F --> A
```

## 9.3. Trạng thái phiếu hẹn

| Trạng thái | Hiển thị | Ý nghĩa |
|---|---|---|
| pending | Chờ xác nhận | Bệnh nhân vừa đặt lịch |
| confirmed | Đã xác nhận | Phòng khám đã xác nhận |
| checked-in | Đã tiếp nhận | Bệnh nhân đã được tiếp nhận |
| completed | Hoàn thành | Đã hoàn tất khám |
| cancelled | Đã hủy | Phiếu hẹn đã được hủy |

## 9.4. Quy tắc nghiệp vụ

- Không cho phép đặt lịch khám đã qua.
- Không cho phép đặt ca khám đã đầy.
- Không cho phép đặt trùng ca khám đang có hiệu lực.
- Chỉ cho phép đặt lịch với bác sĩ đang hoạt động.
- Tự động cấp số thứ tự trong từng ca khám.
- Khi hủy lịch, hệ thống cập nhật lại số lượt đã đặt.
- Khi đổi ca, hệ thống cập nhật số thứ tự của ca mới.
- Chỉ cho phép đổi hoặc hủy phiếu đang chờ hoặc đã xác nhận.
- Không cho phép hủy phiếu đã hoàn thành.
- Bệnh nhân không được xem phiếu của người khác.

---

# 10. CẤU TRÚC THƯ MỤC DỰ ÁN

```text
FinalExam/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── clinicController.js
│   │   └── webController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Specialty.js
│   │   ├── Doctor.js
│   │   ├── Patient.js
│   │   ├── Schedule.js
│   │   └── Appointment.js
│   ├── routes/
│   │   ├── apiRoutes.js
│   │   └── webRoutes.js
│   ├── public/
│   │   ├── main.js
│   │   └── style.css
│   ├── views/
│   ├── app.js
│   ├── seed.js
│   ├── package.json
│   └── package-lock.json
│
├── mobile/
│   ├── assets/
│   ├── components/
│   ├── constants/
│   ├── context/
│   ├── navigation/
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── HomeScreen.js
│   │   ├── DoctorsScreen.js
│   │   ├── DoctorDetailScreen.js
│   │   ├── BookingScreen.js
│   │   ├── AppointmentsScreen.js
│   │   └── ProfileScreen.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── app.json
│   ├── eas.json
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── PHUC-CLINIC.postman_collection.json
├── PHUC-CLINIC.postman_environment.json
├── KIEM-THU-29.md
├── DOC.md
└── README.md
```

---

# 11. HƯỚNG DẪN CÀI ĐẶT BACKEND

## 11.1. Yêu cầu môi trường

- NodeJS.
- npm.
- Git.
- MongoDB Atlas.
- Visual Studio Code.
- Postman.

## 11.2. Tải mã nguồn

```bash
git clone https://github.com/vothanhphuc2809-dot/FinalExam.git
cd FinalExam
```

## 11.3. Cài đặt thư viện

```bash
cd backend
npm ci
```

## 11.4. Cấu hình biến môi trường

Tạo tệp `.env` trong thư mục `backend`.

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=
JWT_SECRET=
ADMIN_EMAIL=
ADMIN_PASSWORD=
```

| Biến | Chức năng |
|---|---|
| PORT | Cổng chạy Backend |
| NODE_ENV | Môi trường hoạt động |
| MONGODB_URI | Chuỗi kết nối MongoDB Atlas |
| JWT_SECRET | Khóa bí mật JWT từ 32 ký tự |
| ADMIN_EMAIL | Email quản trị viên |
| ADMIN_PASSWORD | Mật khẩu quản trị từ 12 ký tự, tối đa 72 byte |

### Hình 01 – Cấu hình biến môi trường

![Cấu hình biến môi trường](https://github.com/user-attachments/assets/570925b1-a93b-4863-a72a-13afc7826b15)

Không đưa tệp `.env` chứa thông tin thật lên GitHub.

## 11.5. Tạo tài khoản quản trị viên

```bash
node seed.js
```

Lệnh seed tạo tài khoản quản trị khi tài khoản chưa tồn tại.

## 11.6. Khởi động Backend

```bash
npm start
```

Truy cập Website tại:

```text
http://localhost:3000
```

Đường dẫn REST API:

```text
http://localhost:3000/api
```

---

# 12. HƯỚNG DẪN CHẠY ỨNG DỤNG ANDROID

## 12.1. Cài đặt thư viện

Mở Terminal tại thư mục gốc dự án.

```bash
cd mobile
npm ci
```

## 12.2. Cấu hình API

Kiểm tra địa chỉ Backend trong tệp:

```text
mobile/services/api.js
```

Địa chỉ API sử dụng khi kết nối đến Render:

```text
https://finalexam-gkag.onrender.com/api
```

## 12.3. Khởi động Expo

```bash
npx expo start --clear
```

Trên Windows PowerShell có thể sử dụng:

```powershell
npx.cmd expo start --clear
```

Trường hợp cần sử dụng kết nối Tunnel:

```bash
npx expo start --tunnel --clear
```

## 12.4. Chạy trên điện thoại

1. Cài đặt Expo Go.
2. Kết nối điện thoại và máy tính cùng mạng Wi-Fi khi chạy LAN.
3. Mở ứng dụng Expo Go.
4. Quét mã QR xuất hiện trong Terminal.
5. Chờ ứng dụng tải hoàn tất.
6. Đăng ký hoặc đăng nhập tài khoản bệnh nhân.
7. Thực hiện các chức năng đặt lịch khám.

---

# 13. HƯỚNG DẪN BUILD APK ANDROID

## 13.1. Thông tin Expo

| Nội dung | Giá trị |
|---|---|
| Expo Account | thanhphuc79 |
| Project | mobile |
| Nền tảng | Android |
| Build Profile | preview |
| Định dạng | APK |

## 13.2. Đăng nhập EAS

```bash
npx eas-cli login
```

## 13.3. Kiểm tra tài khoản

```bash
npx eas-cli whoami
```

## 13.4. Kiểm tra dự án liên kết

```bash
npx eas-cli project:info
```

## 13.5. Build ứng dụng Android

Thực hiện trong thư mục mobile.

```bash
npx eas-cli build --platform android --profile preview
```

## 13.6. Tải ứng dụng

[📲 Tải bản Android APK trên Expo](https://expo.dev/accounts/thanhphuc79/projects/mobile/builds/7fe40763-15c7-427f-8ccf-0f65522b8dba)

---

# 14. DANH SÁCH REST API

## 14.1. Base URL

```text
https://finalexam-gkag.onrender.com/api
```

## 14.2. Xác thực và hồ sơ

| STT | Method | Endpoint | Chức năng |
|---|---|---|---|
| 01 | POST | /auth/register | Đăng ký |
| 02 | POST | /auth/login | Đăng nhập |
| 03 | GET | /profile | Xem hồ sơ |
| 04 | PUT | /profile | Cập nhật hồ sơ |

## 14.3. Quản lý chuyên khoa

| STT | Method | Endpoint | Chức năng |
|---|---|---|---|
| 05 | GET | /specialties | Danh sách chuyên khoa |
| 06 | GET | /specialties/:id | Chi tiết chuyên khoa |
| 07 | POST | /specialties | Thêm chuyên khoa |
| 08 | PUT | /specialties/:id | Sửa chuyên khoa |
| 09 | DELETE | /specialties/:id | Xóa chuyên khoa |

## 14.4. Quản lý bác sĩ

| STT | Method | Endpoint | Chức năng |
|---|---|---|---|
| 10 | GET | /doctors | Danh sách bác sĩ |
| 11 | GET | /doctors/:id | Chi tiết bác sĩ |
| 12 | POST | /doctors | Thêm bác sĩ |
| 13 | PUT | /doctors/:id | Cập nhật bác sĩ |
| 14 | DELETE | /doctors/:id | Xóa bác sĩ |

## 14.5. Quản lý lịch khám

| STT | Method | Endpoint | Chức năng |
|---|---|---|---|
| 15 | GET | /schedules | Danh sách lịch khám |
| 16 | GET | /schedules/:id | Chi tiết lịch khám |
| 17 | POST | /schedules | Thêm lịch khám |
| 18 | PUT | /schedules/:id | Cập nhật lịch khám |
| 19 | DELETE | /schedules/:id | Xóa lịch khám |

## 14.6. Quản lý bệnh nhân

| STT | Method | Endpoint | Chức năng |
|---|---|---|---|
| 20 | GET | /patients | Danh sách bệnh nhân |

## 14.7. Quản lý phiếu hẹn

| STT | Method | Endpoint | Chức năng |
|---|---|---|---|
| 21 | GET | /appointments | Danh sách phiếu hẹn |
| 22 | GET | /appointments/:id | Chi tiết phiếu hẹn |
| 23 | POST | /appointments | Đặt lịch khám |
| 24 | PUT | /appointments/:id | Đổi lịch khám |
| 25 | DELETE | /appointments/:id | Hủy lịch khám |
| 26 | PATCH | /appointments/:id/status | Cập nhật trạng thái |

## 14.8. Thống kê

| STT | Method | Endpoint | Chức năng |
|---|---|---|---|
| 27 | GET | /dashboard | Thống kê hoạt động |

**Tổng cộng 27 cặp phương thức và đường dẫn REST API.**

## 14.9. Mã phản hồi HTTP

| HTTP Status | Ý nghĩa |
|---|---|
| 200 | Xử lý thành công |
| 201 | Tạo dữ liệu thành công |
| 400 | Dữ liệu không hợp lệ |
| 401 | Chưa xác thực |
| 403 | Không có quyền truy cập |
| 404 | Không tìm thấy dữ liệu |
| 409 | Xung đột dữ liệu |
| 429 | Vượt giới hạn yêu cầu |
| 500 | Lỗi máy chủ |

---

# 15. KIỂM THỬ REST API BẰNG POSTMAN

## 15.1. Tài liệu kiểm thử

- [Postman Collection – 24 yêu cầu](./PHUC-CLINIC.postman_collection.json)
- [Postman Environment](./PHUC-CLINIC.postman_environment.json)
- [Tài liệu kiểm thử chi tiết](./KIEM-THU-29.md)

## 15.2. Hướng dẫn thực hiện

1. Mở Postman.
2. Chọn Import.
3. Import tệp Collection.
4. Import tệp Environment.
5. Chọn môi trường PHUC CLINIC - SMART HEALTH.
6. Điền thông tin đăng nhập của tài khoản thử nghiệm.
7. Thực hiện các yêu cầu theo thứ tự nghiệp vụ.
8. Kiểm tra dữ liệu phản hồi và mã HTTP.

Collection gồm 24 yêu cầu kiểm thử, trong đó 17 yêu cầu ban đầu có hình ảnh minh chứng bên dưới.

Số thứ tự trong phần này tương ứng với Postman Collection.

## 15.3. Hình ảnh minh chứng Postman

### Hình 02 – API 01. Đăng nhập bệnh nhân

**POST** `/api/auth/login`

![Đăng nhập bệnh nhân](https://github.com/user-attachments/assets/c600d42e-3a60-4ed8-bfad-6a7803e909f9)

---

### Hình 03 – API 02. Đăng ký bệnh nhân

**POST** `/api/auth/register`

![Đăng ký bệnh nhân](https://github.com/user-attachments/assets/3b030c8a-9385-47e1-b4f7-278d52157cb1)

---

### Hình 04 – API 03. Danh sách chuyên khoa

**GET** `/api/specialties`

![Danh sách chuyên khoa](https://github.com/user-attachments/assets/6828b6ab-91c4-40b8-b659-585b50a67249)

---

### Hình 05 – API 04. Chi tiết chuyên khoa

**GET** `/api/specialties/:id`

![Chi tiết chuyên khoa](https://github.com/user-attachments/assets/4597e552-f2cd-4605-8351-834b908001a8)

---

### Hình 06 – API 05. Danh sách bác sĩ

**GET** `/api/doctors`

![Danh sách bác sĩ](https://github.com/user-attachments/assets/3631b8b9-0424-4483-8f15-04c7e94e9a69)

---

### Hình 07 – API 06. Chi tiết bác sĩ

**GET** `/api/doctors/:id`

![Chi tiết bác sĩ](https://github.com/user-attachments/assets/cd3c56c3-d7dd-4920-804c-344c7e4a2698)

---

### Hình 08 – API 07. Danh sách lịch khám

**GET** `/api/schedules`

![Danh sách lịch khám](https://github.com/user-attachments/assets/84af207e-2932-4072-a770-8c5ac59cf9cb)

---

### Hình 09 – API 08. Hồ sơ bệnh nhân

**GET** `/api/profile`

![Hồ sơ bệnh nhân](https://github.com/user-attachments/assets/b3a22373-1829-4b41-9e68-35c9f1c3b07a)

---

### Hình 10 – API 09. Danh sách phiếu hẹn

**GET** `/api/appointments`

![Danh sách phiếu hẹn](https://github.com/user-attachments/assets/b7f7b543-3e39-4c11-a25e-237476aebea4)

---

### Hình 11 – API 10. Đặt lịch khám

**POST** `/api/appointments`

![Đặt lịch khám](https://github.com/user-attachments/assets/da80091d-3e16-4be6-9ae3-a4a94245a42b)

---

### Hình 12 – API 11. Chi tiết phiếu hẹn

**GET** `/api/appointments/:id`

![Chi tiết phiếu hẹn](https://github.com/user-attachments/assets/8c390888-372b-45ff-af30-f90e3bd663c5)

---

### Hình 13 – API 12. Đổi lịch hẹn

**PUT** `/api/appointments/:id`

![Đổi lịch hẹn](https://github.com/user-attachments/assets/fcfe88e8-54ed-4297-b31e-1a8c71bf434a)

---

### Hình 14 – API 13. Hủy lịch hẹn

**DELETE** `/api/appointments/:id`

![Hủy lịch hẹn](https://github.com/user-attachments/assets/5ac6302a-d205-48c5-ab46-7c69af63b8a9)

---

### Hình 15 – API 14. Xác nhận phiếu hẹn

**PATCH** `/api/appointments/:id/status`

![Xác nhận phiếu hẹn](https://github.com/user-attachments/assets/40af2fc1-78c3-4725-8fca-c850b45b98fc)

---

### Hình 16 – API 15. Thêm chuyên khoa

**POST** `/api/specialties`

![Thêm chuyên khoa](https://github.com/user-attachments/assets/33d1df4a-ac3f-4def-a641-ff0916d11a1e)

---

### Hình 17 – API 16. Thêm bác sĩ

**POST** `/api/doctors`

![Thêm bác sĩ](https://github.com/user-attachments/assets/5f38c9bf-9368-43a0-ad7e-4aa94cd8d293)

---

### Hình 18 – API 17. Đăng nhập quản trị viên

**POST** `/api/auth/login`

![Đăng nhập Admin](https://github.com/user-attachments/assets/40538abd-3f00-408d-98d6-a99f74529f67)

---

# 16. HÌNH ẢNH WEBSITE QUẢN TRỊ

## 16.1. Hình 19 – Đăng nhập quản trị viên

Giao diện cho phép quản trị viên đăng nhập để sử dụng các chức năng quản lý phòng khám.

![Đăng nhập Admin](https://github.com/user-attachments/assets/5140ccef-0cc0-4bf3-913f-2ed85c16342b)

---

## 16.2. Hình 20 – Dashboard

Hiển thị thông tin tổng quan về chuyên khoa, bác sĩ, bệnh nhân, lịch khám và phiếu hẹn.

![Dashboard](https://github.com/user-attachments/assets/833929b6-7ead-4088-8193-6d042c11e43a)

---

## 16.3. Hình 21 – Quản lý chuyên khoa

Quản trị viên theo dõi danh sách và thực hiện các thao tác quản lý chuyên khoa.

![Quản lý chuyên khoa](https://github.com/user-attachments/assets/1f196387-98e4-4454-b2a9-3b85f604b7d8)

---

## 16.4. Hình 22 – Quản lý bác sĩ

Quản lý thông tin bác sĩ, chuyên khoa, kinh nghiệm và chi phí khám.

![Quản lý bác sĩ](https://github.com/user-attachments/assets/e296eafb-bad3-4d1b-80e4-ff9e1c11ee5e)

---

## 16.5. Hình 23 – Quản lý bệnh nhân

Theo dõi danh sách bệnh nhân và thông tin hồ sơ liên quan.

![Quản lý bệnh nhân](https://github.com/user-attachments/assets/9579241b-62cb-4448-8ec8-0aefe16d2d17)

---

## 16.6. Hình 24 – Quản lý lịch khám

Quản lý ngày khám, thời gian làm việc, bác sĩ phụ trách và số lượng bệnh nhân tối đa.

![Quản lý lịch khám](https://github.com/user-attachments/assets/5b07b000-a3a4-4933-a866-7f7042ee85d3)

---

## 16.7. Hình 25 – Quản lý phiếu hẹn

Theo dõi danh sách phiếu hẹn, xác nhận lịch khám và cập nhật trạng thái bệnh nhân.

![Quản lý phiếu hẹn](https://github.com/user-attachments/assets/66e73f4a-0876-4951-a05e-93684aab365f)

---

## 16.8. Hình 26 – Hồ sơ cá nhân

Hiển thị thông tin cá nhân của tài khoản quản trị viên.

![Hồ sơ cá nhân Admin](https://github.com/user-attachments/assets/44a7de5b-d987-46ad-9440-d6381dcbd218)

---

# 17. HÌNH ẢNH ỨNG DỤNG ANDROID

## 17.1. Hình 27 – Đăng nhập bệnh nhân

<div align="center">

<img src="https://github.com/user-attachments/assets/2a2b544d-1d2d-4268-8ba2-588ebe26016b" width="320" alt="Đăng nhập bệnh nhân">

</div>

Bệnh nhân đăng nhập bằng email và mật khẩu đã đăng ký.

---

## 17.2. Hình 28 – Đăng ký tài khoản

<div align="center">

<img src="https://github.com/user-attachments/assets/376927aa-5aec-41af-9fc0-b6ad48d519c9" width="320" alt="Đăng ký tài khoản">

</div>

Cho phép bệnh nhân tạo tài khoản mới để sử dụng ứng dụng.

---

## 17.3. Hình 29 – Trang chủ

<div align="center">

<img src="https://github.com/user-attachments/assets/796c3a6e-f997-40c1-829b-33b26e7f25b9" width="320" alt="Trang chủ">

</div>

Hiển thị các chức năng chính và thông tin phòng khám.

---

## 17.4. Hình 30 – Danh sách bác sĩ

<div align="center">

<img src="https://github.com/user-attachments/assets/e90d6c18-2522-45ba-b9ff-33fc93d4a19a" width="320" alt="Danh sách bác sĩ">

</div>

Bệnh nhân có thể xem danh sách và lựa chọn bác sĩ phù hợp.

---

## 17.5. Hình 31 – Chi tiết bác sĩ

<div align="center">

<img src="https://github.com/user-attachments/assets/1409a3d2-57e5-41d7-967f-24bade9deab4" width="320" alt="Chi tiết bác sĩ">

</div>

Hiển thị thông tin chuyên khoa, kinh nghiệm và thông tin giới thiệu bác sĩ.

---

## 17.6. Hình 32 – Đặt lịch khám

<div align="center">

<img src="https://github.com/user-attachments/assets/1aa2cd77-6c4a-46b7-a790-e8059dcc9bf5" width="320" alt="Đặt lịch khám">

</div>

Bệnh nhân lựa chọn ca khám, nhập lý do khám và gửi yêu cầu đặt lịch.

---

## 17.7. Hình 33 – Phiếu hẹn cá nhân

<div align="center">

<img src="https://github.com/user-attachments/assets/01412a5d-977c-43b4-ac69-a61d1dcf0271" width="320" alt="Phiếu hẹn cá nhân">

</div>

Bệnh nhân theo dõi thông tin bác sĩ, thời gian khám, số thứ tự và trạng thái phiếu hẹn.

---

## 17.8. Hình 34 – Hồ sơ cá nhân

<div align="center">

<img src="https://github.com/user-attachments/assets/491795a5-7a3e-4213-8fcc-22bb6f012869" width="320" alt="Hồ sơ bệnh nhân">

</div>

Cho phép bệnh nhân xem và cập nhật thông tin cá nhân.

---

# 18. TRIỂN KHAI WEBSITE TRÊN RENDER

## 18.1. Thông tin triển khai

| Thành phần | Cấu hình |
|---|---|
| Hosting | Render |
| Loại dịch vụ | Web Service |
| Runtime | Node |
| Branch | main |
| Root Directory | backend |
| Build Command | npm install |
| Start Command | npm start |
| Database | MongoDB Atlas |

## 18.2. Các bước triển khai

1. Đưa mã nguồn dự án lên GitHub.
2. Đăng nhập Render.
3. Tạo Web Service.
4. Kết nối Repository FinalExam.
5. Chọn thư mục backend.
6. Cấu hình lệnh cài đặt và khởi động.
7. Thiết lập biến môi trường.
8. Thực hiện Deploy.
9. Kiểm tra hoạt động Website và REST API.

## 18.3. Đường dẫn Website

[🌐 Truy cập Website quản trị PHÚC CLINIC](https://finalexam-gkag.onrender.com/login)

## 18.4. Đường dẫn API

```text
https://finalexam-gkag.onrender.com/api
```

---

# 19. BẢO MẬT HỆ THỐNG

Các biện pháp bảo mật được áp dụng trong Backend:

- Băm mật khẩu bằng bcryptjs.
- Xác thực người dùng bằng JWT.
- Phân quyền Admin và Patient.
- Kiểm tra dữ liệu đầu vào.
- Kiểm tra quyền truy cập phiếu hẹn.
- Giới hạn số lần gửi yêu cầu xác thực.
- Xử lý lỗi tập trung.
- Kiểm tra trạng thái hợp lệ của phiếu hẹn.
- Lưu token trên ứng dụng di động bằng SecureStore.

## Nguyên tắc quản lý thông tin

- Không đưa tệp `.env` thật lên GitHub.
- Không công khai JWT_SECRET.
- Không công khai chuỗi kết nối MongoDB.
- Không lưu mật khẩu thật trong Postman Environment công khai.
- Chỉ sử dụng dữ liệu giả lập phục vụ học tập.
- Thông tin đăng nhập phục vụ kiểm tra được cung cấp riêng khi cần.

---

# 20. VIDEO DEMO SẢN PHẨM

## 20.1. Thông tin video

| Nội dung | Thông tin |
|---|---|
| Tên dự án | PHÚC CLINIC – SMART HEALTH |
| Sinh viên | Võ Thành Phúc |
| MSSV | CDCNTT18A22 |
| Chủ đề | 29 – Clinic Booking |
| Đường dẫn video | [🎬 XEM VIDEO DEMO SẢN PHẨM](https://drive.google.com/file/d/1bupRXn9q4rbtmLOg7ZFCYG77CP1_lOcn/view?usp=sharing) |

## 20.2. Nội dung trình bày dự kiến

- Giới thiệu sinh viên và đề tài.
- Giới thiệu cấu trúc mã nguồn.
- Giới thiệu Website quản trị.
- Đăng nhập tài khoản Admin.
- Quản lý chuyên khoa.
- Quản lý bác sĩ.
- Quản lý lịch khám.
- Đăng nhập ứng dụng Android.
- Đặt lịch khám.
- Theo dõi số thứ tự.
- Minh họa đổi và hủy lịch.
- Xác nhận phiếu hẹn trên Website.
- Cập nhật trạng thái tiếp nhận.
- Kiểm tra lịch sử cuộc hẹn.
- Minh họa REST API bằng Postman.
- Giới thiệu cơ sở dữ liệu MongoDB Atlas.
- Giới thiệu Website Render và APK Android.

---

# 21. THỐNG KÊ SẢN PHẨM

| STT | Nội dung | Số lượng |
|---|---|---:|
| 01 | Vai trò người dùng | 2 |
| 02 | Collection MongoDB | 6 |
| 03 | REST API theo phương thức và đường dẫn | 27 |
| 04 | Yêu cầu trong Postman Collection | 24 |
| 05 | Kịch bản kiểm thử nghiệp vụ | 20 |
| 06 | Trạng thái phiếu hẹn | 5 |
| 07 | Màn hình React Native trong thư mục screens | 8 |
| 08 | Ảnh cấu hình môi trường | 1 |
| 09 | Ảnh minh chứng Postman | 17 |
| 10 | Ảnh minh chứng Website | 8 |
| 11 | Ảnh minh chứng Android | 8 |
| 12 | Tổng số ảnh minh chứng | **34** |

---

# 22. KẾT QUẢ THỰC HIỆN

Các thành phần đã xây dựng trong dự án:

- Backend NodeJS và Express.
- Website quản trị phòng khám.
- Ứng dụng di động React Native.
- Kết nối cơ sở dữ liệu MongoDB Atlas.
- REST API phục vụ Website và Android.
- Chức năng đăng ký và đăng nhập.
- Xác thực JWT và phân quyền.
- Quản lý chuyên khoa.
- Quản lý bác sĩ.
- Quản lý lịch khám.
- Quản lý phiếu hẹn.
- API đặt lịch, đổi lịch và hủy lịch.
- Quản lý trạng thái tiếp nhận.
- Cấp số thứ tự khám.
- Triển khai Website trên Render.
- Đóng gói Android bằng EAS Build.
- Xây dựng Postman Collection và Environment.
- Xây dựng tài liệu phân tích và kiểm thử.
- Tổng hợp hình ảnh minh chứng.

---

# 23. HẠN CHẾ VÀ HƯỚNG PHÁT TRIỂN

## 23.1. Hạn chế

- Hệ thống sử dụng dữ liệu giả lập.
- Chưa tích hợp thanh toán trực tuyến.
- Chưa tích hợp gửi thông báo nhắc lịch tự động.
- Chưa xây dựng giao diện riêng dành cho bác sĩ.
- Chưa tích hợp hồ sơ bệnh án điện tử đầy đủ.
- Dịch vụ hosting miễn phí có thể cần thời gian khởi động.

## 23.2. Hướng phát triển

- Bổ sung thông báo nhắc lịch khám.
- Tích hợp thanh toán trực tuyến.
- Tích hợp mã QR cho phiếu hẹn.
- Xây dựng chức năng đánh giá bác sĩ.
- Phát triển chức năng tư vấn trực tuyến.
- Bổ sung vai trò bác sĩ và nhân viên tiếp nhận.
- Quản lý hồ sơ bệnh án điện tử.
- Xuất báo cáo PDF và Excel.
- Phát triển phiên bản iOS.
- Nâng cao khả năng bảo mật và hiệu suất hệ thống.

---

# 24. TÀI LIỆU THAM KHẢO

| STT | Tài liệu | Đường dẫn |
|---|---|---|
| 01 | NodeJS | https://nodejs.org |
| 02 | ExpressJS | https://expressjs.com |
| 03 | MongoDB | https://www.mongodb.com/docs |
| 04 | Mongoose | https://mongoosejs.com |
| 05 | React Native | https://reactnative.dev |
| 06 | Expo | https://docs.expo.dev |
| 07 | Postman | https://learning.postman.com |
| 08 | Render | https://render.com/docs |
| 09 | GitHub | https://docs.github.com |
| 10 | Pug | https://pugjs.org |

---

# 25. KẾT LUẬN

PHÚC CLINIC – SMART HEALTH là dự án kết hợp Website quản trị và ứng dụng di động nhằm hỗ trợ quản lý phòng khám và đặt lịch khám trực tuyến.

Thông qua quá trình thực hiện dự án, sinh viên đã vận dụng kiến thức về lập trình Backend, xây dựng REST API, quản lý cơ sở dữ liệu MongoDB, phát triển ứng dụng React Native, xác thực người dùng và triển khai sản phẩm trực tuyến.

Dự án giúp sinh viên nâng cao kỹ năng phân tích yêu cầu, thiết kế hệ thống, tổ chức mã nguồn, xử lý nghiệp vụ, kiểm thử phần mềm và quản lý dự án bằng GitHub.

---

<div align="center">

## 🏥 PHÚC CLINIC – SMART HEALTH

**Chăm sóc sức khỏe – Kết nối công nghệ**

**Sinh viên thực hiện: Võ Thành Phúc**

**MSSV: CDCNTT18A22**

**Lớp: CDCNTT18A**

**Dự án kết thúc môn NodeJS & React Native**

© 2026 PHÚC CLINIC – SMART HEALTH

</div>
