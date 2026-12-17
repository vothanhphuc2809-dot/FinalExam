# PHÚC CLINIC – HEALTH CLINIC

### HỆ THỐNG QUẢN LÝ PHÒNG KHÁM VÀ ĐẶT LỊCH KHÁM TRỰC TUYẾN

## 1. Thông tin sinh viên

- Sinh viên: Võ Thành Phúc.
- Lớp: CDCNTT18A.
- MSSV: CDCNTT18A22.
- Môn học: NodeJS & React Native.
- Chủ đề 29: Clinic Booking – Phòng khám.
- Dự án kết thúc môn .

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

https://finalexam-gkag.onrender.com/login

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

https://finalexam-gkag.onrender.com/api

### API 01 – Đăng nhập bệnh nhân

<img width="1534" height="743" alt="image" src="https://github.com/user-attachments/assets/c600d42e-3a60-4ed8-bfad-6a7803e909f9" />


### API 02 – Đăng ký bệnh nhân

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/3b030c8a-9385-47e1-b4f7-278d52157cb1" />


### API 03 – Danh sách chuyên khoa

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/6828b6ab-91c4-40b8-b659-585b50a67249" />


### API 04 – Chi tiết chuyên khoa

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/4597e552-f2cd-4605-8351-834b908001a8" />


### API 05 – Danh sách bác sĩ

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/3631b8b9-0424-4483-8f15-04c7e94e9a69" />


### API 06 – Chi tiết bác sĩ

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/cd3c56c3-d7dd-4920-804c-344c7e4a2698" />


### API 07 – Danh sách lịch khám

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/84af207e-2932-4072-a770-8c5ac59cf9cb" />


### API 08 – Hồ sơ bệnh nhân

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/b3a22373-1829-4b41-9e68-35c9f1c3b07a" />


### API 09 – Danh sách phiếu hẹn

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/b7f7b543-3e39-4c11-a25e-237476aebea4" />


### API 10 – Đặt lịch khám

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/da80091d-3e16-4be6-9ae3-a4a94245a42b" />


### API 11 – Chi tiết phiếu hẹn

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/8c390888-372b-45ff-af30-f90e3bd663c5" />


### API 12 – Đổi lịch hẹn

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/fcfe88e8-54ed-4297-b31e-1a8c71bf434a" />


### API 13 – Hủy lịch hẹn

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/5ac6302a-d205-48c5-ab46-7c69af63b8a9" />


### API 14 – Xác nhận phiếu hẹn

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/40af2fc1-78c3-4725-8fca-c850b45b98fc" />


### API 15 – Thêm chuyên khoa

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/33d1df4a-ac3f-4def-a641-ff0916d11a1e" />


### API 16 – Thêm bác sĩ

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/5f38c9bf-9368-43a0-ad7e-4aa94cd8d293" />


### API 17 – Đăng nhập Admin

<img width="1920" height="1034" alt="image" src="https://github.com/user-attachments/assets/40538abd-3f00-408d-98d6-a99f74529f67" />


## 14. Hình ảnh Website quản trị

### Đăng nhập Admin

<img width="1592" height="824" alt="image" src="https://github.com/user-attachments/assets/5140ccef-0cc0-4bf3-913f-2ed85c16342b" />

-TÀI KHOẢN ADMIN: vothanhphuc2809@gmail.com

-MẬT KHẨU ADMIN: THANHPHUC28092006

### Dashboard

<img width="1597" height="818" alt="image" src="https://github.com/user-attachments/assets/833929b6-7ead-4088-8193-6d042c11e43a" />


### Quản lý chuyên khoa

<img width="1590" height="814" alt="image" src="https://github.com/user-attachments/assets/1f196387-98e4-4454-b2a9-3b85f604b7d8" />


### Quản lý bác sĩ

<img width="1585" height="775" alt="image" src="https://github.com/user-attachments/assets/e296eafb-bad3-4d1b-80e4-ff9e1c11ee5e" />


### Quản lý bệnh nhân

<img width="1595" height="747" alt="image" src="https://github.com/user-attachments/assets/9579241b-62cb-4448-8ec8-0aefe16d2d17" />


### Quản lý lịch khám

<img width="1583" height="739" alt="image" src="https://github.com/user-attachments/assets/5b07b000-a3a4-4933-a866-7f7042ee85d3" />


### Quản lý phiếu hẹn

<img width="1593" height="735" alt="image" src="https://github.com/user-attachments/assets/66e73f4a-0876-4951-a05e-93684aab365f" />


### Hồ sơ cá nhân

<img width="1587" height="757" alt="image" src="https://github.com/user-attachments/assets/44a7de5b-d987-46ad-9440-d6381dcbd218" />


## 15. Hình ảnh ứng dụng Android

### Đăng nhập user

<img width="859" height="1908" alt="image" src="https://github.com/user-attachments/assets/2a2b544d-1d2d-4268-8ba2-588ebe26016b" />


- TÀI KHOẢN: benhnhan01@example.com

- MẬT KHẨU : PhucClinic@2026

### Đăng ký

<img width="859" height="1908" alt="image" src="https://github.com/user-attachments/assets/376927aa-5aec-41af-9fc0-b6ad48d519c9" />


### Trang chủ

<img width="922" height="2048" alt="image" src="https://github.com/user-attachments/assets/796c3a6e-f997-40c1-829b-33b26e7f25b9" />

### Danh sách bác sĩ

<img width="922" height="2048" alt="image" src="https://github.com/user-attachments/assets/e90d6c18-2522-45ba-b9ff-33fc93d4a19a" />


### Chi tiết bác sĩ

<img width="922" height="2048" alt="image" src="https://github.com/user-attachments/assets/1409a3d2-57e5-41d7-967f-24bade9deab4" />


### Đặt lịch khám

<img width="922" height="2048" alt="image" src="https://github.com/user-attachments/assets/1aa2cd77-6c4a-46b7-a790-e8059dcc9bf5" />


### Phiếu hẹn

<img width="922" height="2048" alt="image" src="https://github.com/user-attachments/assets/01412a5d-977c-43b4-ac69-a61d1dcf0271" />


### Hồ sơ cá nhân

<img width="922" height="2048" alt="image" src="https://github.com/user-attachments/assets/491795a5-7a3e-4213-8fcc-22bb6f012869" />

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

https://finalexam-gkag.onrender.com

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

- Phát triển chức năng thông báo và nhắc nhở lịch khám cho bệnh nhân.
- Tích hợp thanh toán viện phí trực tuyến.
- Bổ sung chức năng phân quyền riêng cho bác sĩ.
- Phát triển phiên bản ứng dụng dành cho hệ điều hành Android và iOS.
- Xây dựng hệ thống thống kê, báo cáo nâng cao về bệnh nhân, bác sĩ và lịch khám.
- Nâng cao tính bảo mật và tối ưu hiệu suất hệ thống.

## 20. Kết luận

PHÚC CLINIC – SMART HEALTH là dự án kết hợp công nghệ Website và ứng dụng di động nhằm hỗ trợ quản lý phòng khám và đặt lịch khám trực tuyến.

Dự án giúp sinh viên vận dụng kiến thức phân tích hệ thống, lập trình Backend, React Native, MongoDB, REST API, kiểm thử và triển khai phần mềm.

---

**PHÚC CLINIC – SMART HEALTH © 2026**

**Designed & Developed by Võ Thành Phúc**

**Chăm sóc sức khỏe – Kết nối công nghệ.**
