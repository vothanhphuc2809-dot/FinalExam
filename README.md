# PHÚC CLINIC – HEALTH CLINIC

### HỆ THỐNG QUẢN LÝ PHÒNG KHÁM VÀ ĐẶT LỊCH KHÁM TRỰC TUYẾN

## 1. Thông tin sinh viên

- Sinh viên: Võ Thành Phúc.
- Lớp: CDCNTT18A.
- MSSV: CDCNTT18A22.
- Môn học: NodeJS & React Native.
- Chủ đề 29: Clinic Booking – Phòng khám.
- Dự án kết thúc môn năm .

## 2. Giới thiệu dự án

PHÚC CLINIC – SMART HEALTH là hệ thống quản lý phòng khám kết hợp Website quản trị và ứng dụng Android.

Hệ thống hỗ trợ bệnh nhân đặt lịch khám trực tuyến, xem thông tin bác sĩ, chuyên khoa, theo dõi phiếu hẹn và số thứ tự khám.

Quản trị viên có thể quản lý thông tin phòng khám, bác sĩ, bệnh nhân, lịch khám và xử lý các phiếu hẹn thông qua Website.

Website và Android sử dụng chung Backend NodeJS, Express và cơ sở dữ liệu MongoDB Atlas.

## 3. Đường dẫn sản phẩm

| Nội dung | Đường dẫn |
|---|---|
| GitHub | [Mã nguồn dự án](https://github.com/vothanhphuc2809-dot/FinalExam) |
| Website Admin | [PHÚC CLINIC](https://finalexam-dclh.onrender.com) |
| Expo Project | [Expo](https://expo.dev/accounts/thanhphuc79/projects/mobile) |
| Android APK | [Tải ứng dụng Android](https://expo.dev/accounts/thanhphuc79/projects/mobile/builds/7fe40763-15c7-427f-8ccf-0f65522b8dba) |
| Tài liệu phân tích | [DOC.md](DOC.md) |
| Kiểm thử API | [Postman Collection](PHUC-CLINIC.postman_collection.json) |

## 4. Công nghệ sử dụng

- NodeJS.
- ExpressJS.
- React Native.
- Expo.
- EAS Build.
- MongoDB Atlas.
- Mongoose.
- Pug Template Engine.
- HTML, CSS, JavaScript.
- JWT Authentication.
- bcrypt.
- Axios.
- Postman.
- Render.
- GitHub.

## 5. Kiến trúc hệ thống

```mermaid
flowchart TD
    A[Website Admin] --> C[NodeJS Express Backend]
    B[Android React Native] -->|REST API| C
    C --> D[Controllers]
    D --> E[Models Mongoose]
    E --> F[(MongoDB Atlas)]
```

Hệ thống sử dụng chung cơ sở dữ liệu để đồng bộ thông tin giữa Website và ứng dụng Android.

## 6. Chức năng Website quản trị

- Đăng nhập quản trị viên.
- Dashboard thống kê.
- Quản lý chuyên khoa.
- Quản lý bác sĩ.
- Quản lý bệnh nhân.
- Quản lý lịch khám.
- Quản lý phiếu hẹn.
- Xác nhận lịch hẹn.
- Cập nhật trạng thái khám.
- Quản lý tài khoản.

## 7. Chức năng ứng dụng Android

- Đăng ký tài khoản bệnh nhân.
- Đăng nhập.
- Xem danh sách chuyên khoa.
- Xem danh sách bác sĩ.
- Xem chi tiết bác sĩ.
- Đặt lịch khám trực tuyến.
- Xem phiếu hẹn cá nhân.
- Hủy phiếu hẹn.
- Theo dõi số thứ tự khám.
- Quản lý hồ sơ cá nhân.
- Đăng xuất.

## 8. Cơ sở dữ liệu MongoDB

| Collection | Chức năng |
|---|---|
| users | Quản lý tài khoản |
| specialties | Quản lý chuyên khoa |
| doctors | Quản lý bác sĩ |
| patients | Quản lý bệnh nhân |
| schedules | Quản lý lịch khám |
| appointments | Quản lý phiếu hẹn |

## 9. Cấu trúc thư mục

```text
FinalExam/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── views/
│   ├── public/
│   ├── app.js
│   ├── seed.js
│   └── package.json
├── mobile/
│   ├── components/
│   ├── constants/
│   ├── context/
│   ├── screens/
│   ├── services/
│   ├── App.js
│   ├── app.json
│   ├── eas.json
│   └── package.json
├── screenshots/
│   ├── postman/
│   ├── website/
│   └── mobile/
├── PHUC-CLINIC.postman_collection.json
├── DOC.md
├── README.md
└── .gitignore
```

## 10. Hướng dẫn chạy Backend

### Tải mã nguồn

```bash
git clone https://github.com/vothanhphuc2809-dot/FinalExam.git
cd FinalExam
```

### Cài đặt thư viện

```bash
cd backend
npm install
```

### Cấu hình biến môi trường

Tạo file .env trong thư mục backend với các biến:

<img width="734" height="157" alt="image" src="https://github.com/user-attachments/assets/570925b1-a93b-4863-a72a-13afc7826b15" />

Điền thông tin kết nối MongoDB và thông tin xác thực hợp lệ của môi trường triển khai. Không công khai file .env.

### Tạo tài khoản quản trị

```bash
node seed.js
```

### Khởi động Backend

```bash
npm start
```

Truy cập Website tại:

http://localhost:3000

## 11. Hướng dẫn chạy ứng dụng React Native

Tại thư mục FinalExam:

```bash
cd mobile
npm install
npx expo start --tunnel --clear
```

Cài đặt Expo Go trên điện thoại và quét mã QR để chạy ứng dụng.

Backend trực tuyến:

https://finalexam-dclh.onrender.com

-TÀI KHOẢN ADMIN: vothanhphuc2809@gmail.com
-MẬT KHẨU ADMIN: THANHPHUC28092006

## 12. Build ứng dụng Android

Cài đặt EAS CLI:

```bash
npm install -g eas-cli
```

Đăng nhập Expo:

```bash
eas login
```

Cấu hình dự án:

```bash
eas build:configure
```

Build Android:

```bash
eas build -p android --profile preview
```

Profile preview cần được cấu hình để tạo file APK có thể cài đặt trực tiếp.

## 13. Kiểm thử REST API bằng Postman

Base URL:

https://finalexam-dclh.onrender.com/api

### API 01 – Đăng nhập bệnh nhân

![Đăng nhập](screenshots/postman/01-dang-nhap.png)

### API 02 – Đăng ký bệnh nhân

![Đăng ký](screenshots/postman/02-dang-ky.png)

### API 03 – Danh sách chuyên khoa

![Danh sách chuyên khoa](screenshots/postman/03-danh-sach-chuyen-khoa.png)

### API 04 – Chi tiết chuyên khoa

![Chi tiết chuyên khoa](screenshots/postman/04-chi-tiet-chuyen-khoa.png)

### API 05 – Danh sách bác sĩ

![Danh sách bác sĩ](screenshots/postman/05-danh-sach-bac-si.png)

### API 06 – Chi tiết bác sĩ

![Chi tiết bác sĩ](screenshots/postman/06-chi-tiet-bac-si.png)

### API 07 – Danh sách lịch khám

![Danh sách lịch khám](screenshots/postman/07-danh-sach-lich-kham.png)

### API 08 – Hồ sơ bệnh nhân

![Hồ sơ bệnh nhân](screenshots/postman/08-ho-so-benh-nhan.png)

### API 09 – Danh sách phiếu hẹn

![Danh sách phiếu hẹn](screenshots/postman/09-danh-sach-phieu-hen.png)

### API 10 – Đặt lịch khám

![Đặt lịch khám](screenshots/postman/10-dat-lich-kham.png)

### API 11 – Chi tiết phiếu hẹn

![Chi tiết phiếu hẹn](screenshots/postman/11-chi-tiet-phieu-hen.png)

### API 12 – Đổi lịch hẹn

![Đổi lịch hẹn](screenshots/postman/12-doi-lich-hen.png)

### API 13 – Hủy lịch hẹn

![Hủy lịch hẹn](screenshots/postman/13-huy-lich-hen.png)

### API 14 – Xác nhận phiếu hẹn

![Xác nhận phiếu hẹn](screenshots/postman/14-xac-nhan-phieu-hen.png)

### API 15 – Thêm chuyên khoa

![Thêm chuyên khoa](screenshots/postman/15-them-chuyen-khoa.png)

### API 16 – Thêm bác sĩ

![Thêm bác sĩ](screenshots/postman/16-them-bac-si.png)

### API 17 – Đăng nhập Admin

![Đăng nhập Admin](screenshots/postman/17-dang-nhap-admin.png)

## 14. Hình ảnh Website quản trị

### Đăng nhập Admin

![Đăng nhập](screenshots/website/01-dang-nhap-admin.png)

### Dashboard

![Dashboard](screenshots/website/02-dashboard.png)

### Quản lý chuyên khoa

![Chuyên khoa](screenshots/website/03-quan-ly-chuyen-khoa.png)

### Quản lý bác sĩ

![Bác sĩ](screenshots/website/04-quan-ly-bac-si.png)

### Quản lý bệnh nhân

![Bệnh nhân](screenshots/website/05-quan-ly-benh-nhan.png)

### Quản lý lịch khám

![Lịch khám](screenshots/website/06-quan-ly-lich-kham.png)

### Quản lý phiếu hẹn

![Phiếu hẹn](screenshots/website/07-quan-ly-phieu-hen.png)

### Quản lý tài khoản

![Tài khoản](screenshots/website/08-quan-ly-tai-khoan.png)

## 15. Hình ảnh ứng dụng Android

### Đăng nhập

![Đăng nhập](screenshots/mobile/01-dang-nhap.png)

### Đăng ký

![Đăng ký](screenshots/mobile/02-dang-ky.png)

### Trang chủ

![Trang chủ](screenshots/mobile/03-trang-chu.png)

### Danh sách bác sĩ

![Danh sách bác sĩ](screenshots/mobile/04-danh-sach-bac-si.png)

### Chi tiết bác sĩ

![Chi tiết bác sĩ](screenshots/mobile/05-chi-tiet-bac-si.png)

### Đặt lịch khám

![Đặt lịch khám](screenshots/mobile/06-dat-lich-kham.png)

### Phiếu hẹn

![Phiếu hẹn](screenshots/mobile/07-phieu-hen.png)

### Hồ sơ cá nhân

![Hồ sơ cá nhân](screenshots/mobile/08-ho-so-ca-nhan.png)

## 16. Triển khai trên Render

Cấu hình triển khai Backend:

- Runtime: Node.
- Branch: main.
- Root Directory: backend.
- Build Command: npm install.
- Start Command: npm start.
- Database: MongoDB Atlas.

Các biến môi trường được cấu hình trực tiếp trên Render.

Website trực tuyến:

https://finalexam-dclh.onrender.com

## 17. Bảo mật

- Mật khẩu được băm bằng bcrypt.
- Xác thực bằng JWT.
- Phân quyền Admin và Patient.
- Kiểm tra dữ liệu đầu vào.
- Không công khai thông tin kết nối MongoDB.
- Không đưa file .env lên GitHub.
- Sử dụng dữ liệu bệnh nhân giả lập.

## 18. Kết quả thực hiện

- Xây dựng Backend NodeJS và Express.
- Xây dựng Website quản trị phòng khám.
- Xây dựng ứng dụng React Native.
- Kết nối MongoDB Atlas.
- Kiểm thử 17 request trên Postman.
- Xuất Postman Collection.
- Triển khai Website trên Render.
- Build ứng dụng Android bằng EAS Build.
- Xây dựng tài liệu phân tích và thiết kế hệ thống.

## 19. Hướng phát triển

- Thông báo nhắc lịch khám.
- Thanh toán trực tuyến.
- Phân quyền riêng cho bác sĩ.
- Phát triển phiên bản iOS.
- Thống kê và báo cáo nâng cao.

## 20. Kết luận

PHÚC CLINIC – SMART HEALTH là dự án kết hợp công nghệ Website và ứng dụng di động nhằm hỗ trợ quản lý phòng khám và đặt lịch khám trực tuyến.

Dự án giúp sinh viên vận dụng kiến thức phân tích hệ thống, lập trình Backend, React Native, MongoDB, REST API, kiểm thử và triển khai phần mềm.

---

**PHÚC CLINIC – SMART HEALTH © 2026**

**Designed & Developed by Võ Thành Phúc**

**Chăm sóc sức khỏe – Kết nối công nghệ.**
