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

<img width="947" height="700" alt="image" src="https://github.com/user-attachments/assets/c222a05a-5480-4b37-bd4a-bebbab48a102" />


### API 02 – Đăng ký bệnh nhân

<img width="975" height="701" alt="image" src="https://github.com/user-attachments/assets/4025bacc-936e-46e7-a932-d6eb7fcfe2e2" />


### API 03 – Danh sách chuyên khoa

<img width="985" height="726" alt="image" src="https://github.com/user-attachments/assets/63f5e69b-0fb4-4073-a414-2e7aecd5e37a" />


### API 04 – Chi tiết chuyên khoa

<img width="965" height="729" alt="image" src="https://github.com/user-attachments/assets/4e438166-ea42-4959-bacd-4a8d95c2049a" />


### API 05 – Danh sách bác sĩ

<img width="956" height="718" alt="image" src="https://github.com/user-attachments/assets/6295002c-9d0f-469b-930e-dcaa17c5587e" />


### API 06 – Chi tiết bác sĩ

<img width="942" height="684" alt="image" src="https://github.com/user-attachments/assets/8dd294dd-4731-4b1a-93f3-1c54f7d5e099" />


### API 07 – Danh sách lịch khám

<img width="969" height="723" alt="image" src="https://github.com/user-attachments/assets/c2686541-dd52-414d-8920-ec03dae2f846" />


### API 08 – Hồ sơ bệnh nhân

<img width="934" height="702" alt="image" src="https://github.com/user-attachments/assets/5d11a067-fca2-4ec8-b6f9-8bbca438716f" />


### API 09 – Danh sách phiếu hẹn

<img width="935" height="720" alt="image" src="https://github.com/user-attachments/assets/a2944ae8-7a39-46d2-adc5-16bec33dedad" />


### API 10 – Đặt lịch khám

<img width="933" height="711" alt="image" src="https://github.com/user-attachments/assets/edcd69ec-08ee-4323-be1f-002ec5e7a6d8" />


### API 11 – Chi tiết phiếu hẹn

<img width="936" height="734" alt="image" src="https://github.com/user-attachments/assets/897a2355-f138-466a-bd16-f69c5dc45f3a" />


### API 12 – Đổi lịch hẹn

<img width="922" height="707" alt="image" src="https://github.com/user-attachments/assets/974e6651-3559-426d-86f4-b997742d2d80" />


### API 13 – Hủy lịch hẹn

<img width="951" height="695" alt="image" src="https://github.com/user-attachments/assets/463ee38b-9193-458a-a210-2e248492082f" />

### API 14 – Xác nhận phiếu hẹn

<img width="977" height="717" alt="image" src="https://github.com/user-attachments/assets/f95074e7-90d1-4658-8db2-acf4d124e339" />


### API 15 – Thêm chuyên khoa

<img width="955" height="679" alt="image" src="https://github.com/user-attachments/assets/5f74ea06-9d66-4a65-867c-1dcc175a44a0" />


### API 16 – Thêm bác sĩ

<img width="962" height="725" alt="image" src="https://github.com/user-attachments/assets/01fb64ef-abc7-4368-83af-db2a895febfd" />


### API 17 – Đăng nhập Admin

<img width="960" height="686" alt="image" src="https://github.com/user-attachments/assets/121fac95-ae10-477b-8f65-829f55e58f80" />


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
