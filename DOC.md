# DOC.md – PHÚC CLINIC – SMART HEALTH

> **Dự án kết thúc môn NodeJS & React Native – Chủ đề 29: Clinic Booking – Phòng khám**  
> Tài liệu phân tích, thiết kế và kiểm thử dự án. Nội dung được xây dựng theo đề tài PHÚC CLINIC của sinh viên và bố cục DOC.md trong tài liệu hướng dẫn tham khảo.

---

## Thông tin dự án

| Nội dung | Thông tin |
|---|---|
| Tên dự án | **PHÚC CLINIC – SMART HEALTH** |
| Chủ đề | 29 – Clinic Booking – Phòng khám |
| Sinh viên | **Võ Thành Phúc** |
| Lớp | Bổ sung sau |
| MSSV | Bổ sung sau |
| Backend | NodeJS, Express |
| Website | Pug, HTML, CSS, JavaScript |
| Mobile | React Native, Expo (Android) |
| Cơ sở dữ liệu | MongoDB Atlas |
| Xác thực | JWT, bcrypt |
| Kiểm thử API | Postman |
| Triển khai | Render |
| Quản lý mã nguồn | GitHub |

> **Phạm vi dữ liệu:** sử dụng dữ liệu bệnh nhân, tài khoản và thông tin khám giả lập phục vụ học tập. Không sử dụng hồ sơ sức khỏe thật hoặc thông tin định danh thật.

---

# 1. MÔ TẢ BÀI TOÁN, MỤC TIÊU VÀ PHẠM VI

## 1.1. Bài toán thực tế

Việc quản lý lịch khám bằng sổ ghi chép hoặc tin nhắn riêng lẻ có thể gây trùng lịch, khó theo dõi số lượng bệnh nhân, mất thời gian xác nhận và khó tra cứu lịch sử đặt khám. Bệnh nhân cũng cần một phương thức thuận tiện để tìm bác sĩ, chọn thời gian khám và theo dõi trạng thái lịch hẹn.

**PHÚC CLINIC – SMART HEALTH** là hệ thống quản lý phòng khám và đặt lịch khám trực tuyến gồm Website quản trị và ứng dụng Android dành cho bệnh nhân. Hai nền tảng sử dụng chung REST API, máy chủ NodeJS – Express và cơ sở dữ liệu MongoDB Atlas.

## 1.2. Mục tiêu

- Số hóa việc quản lý chuyên khoa, bác sĩ, lịch làm việc, bệnh nhân và phiếu hẹn.
- Cho phép bệnh nhân tìm kiếm chuyên khoa, bác sĩ và đặt lịch khám trên Android.
- Hỗ trợ quản trị viên xác nhận, tiếp nhận, hoàn thành hoặc hủy lịch hẹn.
- Cung cấp số thứ tự và trạng thái lịch hẹn để bệnh nhân theo dõi.
- Đồng bộ dữ liệu giữa Website và Android thông qua cùng hệ thống API.
- Đảm bảo xác thực, phân quyền và kiểm tra dữ liệu ở phía máy chủ.

## 1.3. Phạm vi thực hiện

**Trong phạm vi:**
- Đăng ký, đăng nhập và quản lý hồ sơ tài khoản.
- Quản lý chuyên khoa, bác sĩ, lịch làm việc.
- Quản lý bệnh nhân và lịch hẹn.
- Đặt, đổi, hủy và cập nhật trạng thái lịch hẹn.
- Cấp số thứ tự khám và thống kê hoạt động.
- Kiểm thử API, triển khai Website/API và build APK.

**Ngoài phạm vi:**
- Thanh toán trực tuyến.
- Kết nối thiết bị y tế hoặc hệ thống bệnh viện bên ngoài.
- Chẩn đoán bệnh, kê đơn hoặc thay thế tư vấn của nhân viên y tế.
- Sử dụng dữ liệu sức khỏe thật trong bản demo.

---

# 2. VAI TRÒ NGƯỜI DÙNG VÀ LUỒNG NGHIỆP VỤ

## 2.1. Vai trò và quyền hạn

| Vai trò | Quyền và trách nhiệm |
|---|---|
| **ADMIN – Quản trị viên** | Quản lý chuyên khoa, bác sĩ, lịch làm việc, bệnh nhân và phiếu hẹn; xác nhận, tiếp nhận, hoàn thành hoặc hủy lịch; xem dashboard thống kê. |
| **PATIENT – Bệnh nhân** | Đăng ký, đăng nhập; xem chuyên khoa và bác sĩ; đặt lịch; xem lịch hẹn và số thứ tự; đổi/hủy lịch theo điều kiện; cập nhật hồ sơ cá nhân. |

**Nguyên tắc phân quyền:**
- Backend xác định vai trò từ JWT đã xác minh, không tin `role` do ứng dụng gửi lên.
- Bệnh nhân chỉ được xem, thay đổi hoặc hủy lịch hẹn thuộc tài khoản của mình.
- Chỉ ADMIN được tạo/sửa/xóa chuyên khoa, bác sĩ, lịch làm việc và cập nhật trạng thái nghiệp vụ của lịch hẹn.
- ADMIN chỉ truy cập các chức năng quản trị sau khi xác thực hợp lệ.

## 2.2. Luồng đặt lịch khám

1. Quản trị viên tạo chuyên khoa và hồ sơ bác sĩ.
2. Quản trị viên thiết lập lịch làm việc, thời gian và sức chứa của từng lịch.
3. Bệnh nhân đăng nhập ứng dụng Android.
4. Bệnh nhân chọn chuyên khoa, bác sĩ và lịch khám còn chỗ.
5. Bệnh nhân nhập lý do khám và gửi yêu cầu đặt lịch.
6. Backend xác thực tài khoản, kiểm tra lịch còn chỗ và tạo phiếu hẹn.
7. Backend cấp số thứ tự trong phạm vi lịch khám và lưu dữ liệu vào MongoDB.
8. Quản trị viên xem danh sách lịch hẹn trên Website và xác nhận.
9. Bệnh nhân mở ứng dụng để theo dõi số thứ tự và trạng thái.
10. Nhân viên phòng khám tiếp nhận và cập nhật trạng thái theo quy trình.

## 2.3. Nguồn dữ liệu – xử lý – kết quả

| Giai đoạn | Nội dung |
|---|---|
| Nguồn dữ liệu | Chuyên khoa, bác sĩ, lịch làm việc do ADMIN quản lý; thông tin đặt lịch do PATIENT cung cấp. |
| Xử lý | Backend kiểm tra JWT, quyền sở hữu, dữ liệu đầu vào, lịch hợp lệ và sức chứa còn lại. |
| Lưu trữ | MongoDB lưu tài khoản, chuyên khoa, bác sĩ, bệnh nhân, lịch làm việc và lịch hẹn. |
| Kết quả | API trả dữ liệu JSON; Website/Android tải lại dữ liệu và hiển thị số thứ tự, lịch khám, trạng thái mới nhất. |

## 2.4. Quy tắc nghiệp vụ chính

- Chỉ cho đặt lịch trong lịch làm việc hợp lệ và còn sức chứa.
- Không cho phép số lượng lịch hẹn hợp lệ vượt quá `capacity`.
- `queueNumber` được cấp ở phía backend, không nhận số thứ tự do client tự gửi.
- Không cho bệnh nhân thao tác với lịch hẹn của tài khoản khác.
- Không cho đổi/hủy lịch đã hoàn thành hoặc đã hủy.
- Khi đổi lịch, backend phải kiểm tra lịch mới còn chỗ trước khi cập nhật; việc giữ chỗ lịch mới và giải phóng chỗ lịch cũ phải được xử lý nhất quán.
- Cần chống đặt trùng do nhấn nút nhiều lần hoặc gửi request đồng thời.
- Thời gian lưu trong database thống nhất theo kiểu Date/ISO 8601; khi hiển thị cần quy đổi phù hợp múi giờ Việt Nam.
- Các quy tắc trên phải được kiểm tra tại backend, không chỉ kiểm tra ở giao diện.

---

# 3. CHỨC NĂNG WEBSITE VÀ ỨNG DỤNG ANDROID

## 3.1. Website quản trị

Website sử dụng Pug, HTML, CSS và JavaScript; tập trung vào nghiệp vụ quản trị.

| Trang | Vai trò | Chức năng |
|---|---|---|
| `/login` | ADMIN | Đăng nhập quản trị. |
| `/dashboard` | ADMIN | Thống kê tổng số bệnh nhân, bác sĩ, lịch hẹn và tình trạng lịch. |
| `/specialties` | ADMIN | Danh sách, tìm kiếm, thêm, sửa, xóa chuyên khoa. |
| `/doctors` | ADMIN | Danh sách, tìm kiếm, thêm, sửa, xóa bác sĩ; lọc theo chuyên khoa. |
| `/schedules` | ADMIN | Quản lý lịch làm việc, ngày, giờ, sức chứa. |
| `/patients` | ADMIN | Danh sách và thông tin bệnh nhân. |
| `/appointments` | ADMIN | Danh sách, tìm kiếm, lọc và quản lý phiếu hẹn. |
| `/appointments/:id` | ADMIN | Chi tiết lịch hẹn, xác nhận, tiếp nhận, hoàn thành hoặc hủy theo quy tắc. |

Yêu cầu giao diện:
- Có thanh điều hướng rõ ràng và trạng thái đăng nhập.
- Có thông báo thành công/lỗi khi thao tác.
- Có xác nhận trước thao tác xóa hoặc hủy.
- Có tìm kiếm, lọc dữ liệu ở các danh sách cần thiết.
- Responsive trên màn hình máy tính, máy tính bảng và điện thoại.
- Không hiển thị mật khẩu hoặc thông tin bí mật.

## 3.2. Ứng dụng Android

Ứng dụng được xây dựng bằng React Native và Expo, dành cho PATIENT.

| Màn hình | Chức năng |
|---|---|
| Login | Đăng nhập tài khoản bệnh nhân. |
| Register | Đăng ký tài khoản mới. |
| Home | Trang chủ, giới thiệu và truy cập nhanh các chức năng. |
| Specialties | Danh sách và tìm kiếm chuyên khoa. |
| Doctors | Danh sách bác sĩ theo chuyên khoa. |
| DoctorDetail | Thông tin bác sĩ và lịch khám khả dụng. |
| Booking | Chọn lịch, nhập lý do và gửi yêu cầu đặt lịch. |
| MyAppointments | Danh sách lịch hẹn cá nhân và trạng thái. |
| AppointmentDetail | Chi tiết lịch hẹn, số thứ tự và thao tác được phép. |
| Profile | Xem/cập nhật hồ sơ cá nhân, đăng xuất. |

Yêu cầu kỹ thuật và trải nghiệm:
- Tối thiểu 5 màn hình chức năng.
- Sử dụng component, props, state và hooks.
- Tách các hàm gọi API vào thư mục `services`.
- Có trạng thái Loading, Empty và Error.
- Có kiểm tra dữ liệu biểu mẫu và khóa nút khi đang gửi.
- Có xác nhận trước khi hủy lịch.
- Lưu token bằng cơ chế lưu trữ an toàn phù hợp trên Expo; không lưu mật khẩu dạng rõ.
- Khi token hết hạn hoặc API trả 401, xóa phiên đăng nhập và yêu cầu đăng nhập lại.
- Có ít nhất một tính năng thiết bị phù hợp với ứng dụng; đề xuất dùng thông báo cục bộ nhắc lịch khám nếu được triển khai và kiểm thử trên Android.

## 3.3. Điều hướng Android đề xuất

```text
Login
 ├── Register
 └── Main Tabs
      ├── Home
      │    └── Specialties
      │         └── Doctors
      │              └── DoctorDetail
      │                   └── Booking
      ├── MyAppointments
      │    └── AppointmentDetail
      └── Profile
```

Khi điều hướng, truyền `doctorId`, `scheduleId` hoặc `appointmentId` cần thiết; màn hình đích tải dữ liệu mới nhất từ API thay vì phụ thuộc bản ghi cũ truyền qua navigation.

---

# 4. THIẾT KẾ CƠ SỞ DỮ LIỆU MONGODB

Dự kiến có 6 collection nghiệp vụ/tài khoản theo thiết kế đề tài: `users`, `specialties`, `doctors`, `patients`, `schedules`, `appointments`.

## 4.1. Collection và trường dữ liệu

| Collection | Trường | Kiểu dữ liệu | Mô tả |
|---|---|---|---|
| `users` | `_id` | ObjectId | Khóa chính. |
|  | `fullName` | String | Họ tên tài khoản. |
|  | `email` | String | Email đăng nhập, nên duy nhất. |
|  | `password` | String | Mật khẩu đã băm bằng bcrypt; không trả về client. |
|  | `role` | String/Enum | `ADMIN` hoặc `PATIENT`. |
| `specialties` | `_id` | ObjectId | Khóa chính. |
|  | `name` | String | Tên chuyên khoa. |
|  | `description` | String | Mô tả chuyên khoa. |
| `doctors` | `_id` | ObjectId | Khóa chính. |
|  | `fullName` | String | Họ tên bác sĩ. |
|  | `specialtyId` | ObjectId | Tham chiếu `specialties`. |
|  | `experience` | Number | Số năm kinh nghiệm, không âm. |
|  | `description` | String | Giới thiệu bác sĩ. |
|  | `image` | String | Đường dẫn ảnh hoặc URL ảnh. |
| `patients` | `_id` | ObjectId | Khóa chính. |
|  | `userId` | ObjectId | Tham chiếu `users`, nên duy nhất. |
|  | `fullName` | String | Họ tên bệnh nhân. |
|  | `phone` | String | Số điện thoại giả lập. |
| `schedules` | `_id` | ObjectId | Khóa chính. |
|  | `doctorId` | ObjectId | Tham chiếu `doctors`. |
|  | `date` | Date | Ngày làm việc. |
|  | `startTime` | String | Giờ bắt đầu. |
|  | `endTime` | String | Giờ kết thúc. |
|  | `capacity` | Number | Sức chứa tối đa, số nguyên dương. |
| `appointments` | `_id` | ObjectId | Khóa chính. |
|  | `patientId` | ObjectId | Tham chiếu `patients`. |
|  | `doctorId` | ObjectId | Tham chiếu `doctors`. |
|  | `scheduleId` | ObjectId | Tham chiếu `schedules`. |
|  | `queueNumber` | Number | Số thứ tự do server cấp. |
|  | `reason` | String | Lý do khám mô phỏng. |
|  | `status` | String/Enum | Trạng thái lịch hẹn. |
|  | `createdAt` | Date | Thời điểm tạo. |

> Có thể bổ sung `updatedAt`, `confirmedAt`, `checkedInAt`, `completedAt` hoặc trường ghi chú quản trị trong quá trình triển khai. Nếu bổ sung, cần cập nhật lại schema, API Contract và kiểm thử tương ứng.

## 4.2. Quan hệ dữ liệu

```text
specialties 1 ───── n doctors
doctors     1 ───── n schedules
patients    1 ───── n appointments
doctors     1 ───── n appointments
schedules   1 ───── n appointments
users       1 ───── 1 patients
```

- Một chuyên khoa có thể có nhiều bác sĩ.
- Một bác sĩ có thể có nhiều lịch làm việc.
- Một bệnh nhân có thể tạo nhiều lịch hẹn.
- Mỗi lịch hẹn tham chiếu một bệnh nhân, một bác sĩ và một lịch làm việc.
- `doctorId` trong lịch hẹn phải phù hợp với `doctorId` của `scheduleId`.

## 4.3. Validation và chỉ mục đề xuất

- Chuẩn hóa email trước khi lưu; tạo unique index cho `users.email`.
- Kiểm tra ObjectId đúng định dạng trước khi truy vấn.
- Kiểm tra các tài liệu được tham chiếu có tồn tại.
- `experience` là số không âm; `capacity` là số nguyên dương.
- `startTime` phải sớm hơn `endTime`.
- `reason` không được rỗng khi đặt lịch.
- `queueNumber` phải duy nhất trong phạm vi một `scheduleId`.
- Tạo index cho `doctors.specialtyId`, `schedules.doctorId + date`, `appointments.patientId + createdAt`, `appointments.scheduleId + queueNumber`.
- Cần thiết kế cơ chế cấp số thứ tự và kiểm tra sức chứa an toàn khi có nhiều request đồng thời (transaction hoặc cơ chế cập nhật có điều kiện phù hợp).
- Không cho client tự gửi `patientId`, `queueNumber` hoặc quyền quản trị để ghi đè dữ liệu do server xác định.

---

# 5. TRẠNG THÁI LỊCH HẸN VÀ QUY TẮC NGHIỆP VỤ

## 5.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa |
|---|---|
| `pending` | Bệnh nhân đã gửi yêu cầu, chờ quản trị viên xác nhận. |
| `confirmed` | Lịch hẹn đã được xác nhận. |
| `checked-in` | Bệnh nhân đã đến và được tiếp nhận. |
| `completed` | Cuộc hẹn đã hoàn thành. |
| `cancelled` | Lịch hẹn đã bị hủy. |

## 5.2. Luồng chuyển trạng thái đề xuất

| Trạng thái hiện tại | Trạng thái tiếp theo | Người thực hiện / Điều kiện |
|---|---|---|
| `pending` | `confirmed` | ADMIN xác nhận lịch hợp lệ. |
| `pending` | `cancelled` | ADMIN hoặc bệnh nhân là chủ lịch hẹn, theo chính sách hủy. |
| `confirmed` | `checked-in` | ADMIN/nhân viên tiếp nhận bệnh nhân. |
| `confirmed` | `cancelled` | ADMIN hoặc bệnh nhân là chủ lịch hẹn, nếu còn đủ điều kiện hủy. |
| `checked-in` | `completed` | ADMIN/nhân viên cập nhật sau khi hoàn tất. |
| `completed` | Không đổi | Trạng thái kết thúc. |
| `cancelled` | Không đổi | Trạng thái kết thúc. |

**Lưu ý:** Đây là quy tắc chuyển trạng thái đề xuất để triển khai. Nếu nghiệp vụ thực tế của lớp/giảng viên quy định khác, cần cập nhật bảng này đồng thời với backend, Website, Android và Postman.

## 5.3. Quy tắc đặt và đổi lịch

- Bệnh nhân chỉ đặt lịch có trong danh sách lịch làm việc hợp lệ.
- Lịch đã đủ `capacity` không được nhận thêm lịch hẹn.
- Số thứ tự được cấp tuần tự trong từng lịch làm việc.
- Không cấp trùng số thứ tự cho cùng một `scheduleId`.
- Khi đổi lịch, phải kiểm tra lịch mới còn chỗ và cập nhật quan hệ lịch hẹn nhất quán.
- Khi hủy lịch, lịch hẹn chuyển `cancelled`; quy tắc tính lại số thứ tự/sức chứa phải được thống nhất trong backend.
- Lịch `completed` và `cancelled` không được đổi hoặc hủy lần nữa.
- Backend phải kiểm tra quyền sở hữu của bệnh nhân trước mọi thao tác xem, sửa hoặc hủy.

---

# 6. REST API CONTRACT

## 6.1. Quy ước chung

- API Base URL khi triển khai: `https://<domain-backend>/api`.
- Request và response sử dụng JSON.
- ID MongoDB truyền qua URL là ObjectId dạng chuỗi.
- Các API cần đăng nhập sử dụng header:

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

- API đăng nhập/đăng ký là ngoại lệ, không yêu cầu token.
- ADMIN và PATIENT được phân quyền tại middleware/backend.
- Thành công trả JSON phù hợp với dữ liệu; danh sách rỗng trả `200` với mảng rỗng.
- Không trả trường mật khẩu hoặc hash mật khẩu.
- Không đưa MongoDB URI, JWT secret hoặc thông tin bí mật vào ứng dụng Android.

## 6.2. Danh sách API dự kiến

| STT | Method | Endpoint | Chức năng | Quyền |
|---:|---|---|---|---|
| 1 | POST | `/api/auth/register` | Đăng ký bệnh nhân | Công khai |
| 2 | POST | `/api/auth/login` | Đăng nhập | Công khai |
| 3 | GET | `/api/profile` | Xem hồ sơ hiện tại | ADMIN/PATIENT |
| 4 | PUT | `/api/profile` | Cập nhật hồ sơ hiện tại | ADMIN/PATIENT |
| 5 | GET | `/api/specialties` | Danh sách chuyên khoa | Đã đăng nhập |
| 6 | POST | `/api/specialties` | Thêm chuyên khoa | ADMIN |
| 7 | GET | `/api/specialties/:id` | Chi tiết chuyên khoa | Đã đăng nhập |
| 8 | PUT | `/api/specialties/:id` | Cập nhật chuyên khoa | ADMIN |
| 9 | DELETE | `/api/specialties/:id` | Xóa chuyên khoa | ADMIN |
| 10 | GET | `/api/doctors` | Danh sách/tìm kiếm/lọc bác sĩ | Đã đăng nhập |
| 11 | POST | `/api/doctors` | Thêm bác sĩ | ADMIN |
| 12 | GET | `/api/doctors/:id` | Chi tiết bác sĩ | Đã đăng nhập |
| 13 | PUT | `/api/doctors/:id` | Cập nhật bác sĩ | ADMIN |
| 14 | DELETE | `/api/doctors/:id` | Xóa bác sĩ | ADMIN |
| 15 | GET | `/api/schedules` | Danh sách/lọc lịch làm việc | Đã đăng nhập |
| 16 | POST | `/api/schedules` | Tạo lịch làm việc | ADMIN |
| 17 | GET | `/api/schedules/:id` | Chi tiết lịch làm việc | Đã đăng nhập |
| 18 | PUT | `/api/schedules/:id` | Cập nhật lịch làm việc | ADMIN |
| 19 | DELETE | `/api/schedules/:id` | Xóa lịch làm việc | ADMIN |
| 20 | GET | `/api/appointments` | Danh sách lịch hẹn | ADMIN: tất cả; PATIENT: của mình |
| 21 | POST | `/api/appointments` | Đặt lịch khám | PATIENT |
| 22 | GET | `/api/appointments/:id` | Chi tiết lịch hẹn | ADMIN/chủ lịch hẹn |
| 23 | PUT | `/api/appointments/:id` | Đổi lịch/cập nhật thông tin được phép | PATIENT: chủ lịch, theo điều kiện |
| 24 | DELETE | `/api/appointments/:id` | Hủy lịch hẹn | PATIENT: chủ lịch, theo điều kiện; ADMIN |
| 25 | PATCH | `/api/appointments/:id/status` | Cập nhật trạng thái | ADMIN |
| 26 | GET | `/api/dashboard` | Thống kê hoạt động phòng khám | ADMIN |

> Bảng API ban đầu của đề tài có 26 endpoint theo danh sách đã cung cấp. Khi triển khai, nếu phát sinh endpoint bổ sung thì cập nhật số thứ tự, Postman Collection và tài liệu này. Mục tiêu tối thiểu của tài liệu tham khảo là 15 API; danh sách hiện tại vượt mức đó.

## 6.3. Chi tiết dữ liệu request đề xuất

### 1. Đăng ký – `POST /api/auth/register`

```json
{
  "fullName": "Nguyen Van A",
  "email": "patient.demo@example.com",
  "password": "DemoPassword123",
  "phone": "0900000000"
}
```

- Thành công: `201 Created`, trả thông tin tài khoản và hồ sơ cần thiết, không trả password/hash.
- Lỗi: `400` dữ liệu thiếu/sai; `409` email đã tồn tại.

### 2. Đăng nhập – `POST /api/auth/login`

```json
{
  "email": "patient.demo@example.com",
  "password": "DemoPassword123"
}
```

- Thành công: `200 OK`, trả `accessToken` và thông tin user không nhạy cảm.
- Lỗi: `400` dữ liệu không hợp lệ; `401` thông tin đăng nhập không đúng.

### 3. Tạo chuyên khoa – `POST /api/specialties`

```json
{
  "name": "Tim mach",
  "description": "Kham va tu van cac van de tim mach."
}
```

- Quyền: ADMIN.
- Thành công: `201 Created`.
- Lỗi: `400` thiếu tên; `401` chưa đăng nhập; `403` không đủ quyền; `409` tên bị trùng nếu hệ thống áp dụng ràng buộc này.

### 4. Tạo bác sĩ – `POST /api/doctors`

```json
{
  "fullName": "BS. Nguyen Van B",
  "specialtyId": "<SPECIALTY_OBJECT_ID>",
  "experience": 8,
  "description": "Thong tin gioi thieu bac si.",
  "image": "https://example.com/doctor-demo.jpg"
}
```

- Quyền: ADMIN.
- Thành công: `201 Created`.
- Lỗi: `400` dữ liệu không hợp lệ; `404` chuyên khoa không tồn tại.

### 5. Tạo lịch làm việc – `POST /api/schedules`

```json
{
  "doctorId": "<DOCTOR_OBJECT_ID>",
  "date": "2026-12-25T00:00:00.000Z",
  "startTime": "08:00",
  "endTime": "11:00",
  "capacity": 20
}
```

- Quyền: ADMIN.
- Thành công: `201 Created`.
- Lỗi: `400` ngày/giờ/sức chứa không hợp lệ; `404` bác sĩ không tồn tại; `409` lịch bị trùng theo quy tắc hệ thống.

### 6. Đặt lịch khám – `POST /api/appointments`

```json
{
  "doctorId": "<DOCTOR_OBJECT_ID>",
  "scheduleId": "<SCHEDULE_OBJECT_ID>",
  "reason": "Kham suc khoe dinh ky."
}
```

- Quyền: PATIENT.
- Backend lấy `patientId` từ token và tự cấp `queueNumber`; client không được tự quyết định hai trường này.
- Thành công: `201 Created`, trả phiếu hẹn gồm mã lịch hẹn, bác sĩ, lịch khám, số thứ tự và trạng thái `pending`.
- Lỗi: `400` dữ liệu không hợp lệ; `401` thiếu/sai token; `403` sai vai trò; `404` lịch/bác sĩ không tồn tại; `409` lịch hết chỗ hoặc xung đột đặt lịch.

### 7. Đổi lịch – `PUT /api/appointments/:id`

```json
{
  "scheduleId": "<NEW_SCHEDULE_OBJECT_ID>",
  "reason": "Cap nhat lich kham."
}
```

- Quyền: PATIENT là chủ lịch hẹn; chỉ áp dụng với trạng thái còn cho phép đổi.
- Backend kiểm tra lịch mới thuộc đúng bác sĩ hoặc quy tắc đổi bác sĩ được cho phép, còn sức chứa và cập nhật nhất quán.
- Thành công: `200 OK`.
- Lỗi: `400` dữ liệu sai; `403` không phải chủ lịch; `404` không tìm thấy lịch; `409` trạng thái không cho phép hoặc lịch mới hết chỗ.

### 8. Hủy lịch – `DELETE /api/appointments/:id`

- Quyền: PATIENT là chủ lịch hẹn hoặc ADMIN.
- Thành công: `204 No Content` hoặc `200 OK` nếu dự án thống nhất trả JSON.
- Lỗi: `401` chưa đăng nhập; `403` không có quyền; `404` không tìm thấy; `409` lịch đã hoàn thành/đã hủy hoặc không còn được phép hủy.

### 9. Cập nhật trạng thái – `PATCH /api/appointments/:id/status`

```json
{
  "status": "confirmed"
}
```

- Quyền: ADMIN.
- Giá trị được chấp nhận: `pending`, `confirmed`, `checked-in`, `completed`, `cancelled`, nhưng backend chỉ cho chuyển theo bảng trạng thái tại Mục 5.
- Thành công: `200 OK`.
- Lỗi: `400` trạng thái không hợp lệ; `403` không đủ quyền; `404` không tìm thấy; `409` chuyển trạng thái không hợp lệ.

## 6.4. Query tìm kiếm và lọc đề xuất

| API | Query | Ý nghĩa |
|---|---|---|
| `GET /api/specialties` | `q` | Tìm theo tên chuyên khoa. |
| `GET /api/doctors` | `q`, `specialtyId` | Tìm theo tên bác sĩ, lọc chuyên khoa. |
| `GET /api/schedules` | `doctorId`, `date` | Lọc lịch theo bác sĩ/ngày. |
| `GET /api/appointments` | `status`, `date`, `doctorId` | ADMIN lọc lịch hẹn; PATIENT chỉ nhận dữ liệu của mình. |

## 6.5. Mã HTTP và xử lý lỗi

| Mã | Ý nghĩa |
|---:|---|
| `200` | Thành công. |
| `201` | Tạo dữ liệu thành công. |
| `204` | Xóa thành công, không có response body. |
| `400` | Dữ liệu đầu vào thiếu hoặc không hợp lệ. |
| `401` | Chưa đăng nhập, token thiếu/hết hạn/không hợp lệ. |
| `403` | Đã đăng nhập nhưng không có quyền. |
| `404` | Không tìm thấy tài nguyên. |
| `409` | Xung đột dữ liệu, hết chỗ hoặc chuyển trạng thái không hợp lệ. |
| `500` | Lỗi máy chủ ngoài dự kiến. |

Định dạng lỗi thống nhất đề xuất:

```json
{
  "success": false,
  "message": "Noi dung loi phu hop."
}
```

Không trả stack trace, mật khẩu, JWT secret hoặc chuỗi kết nối database trong response.

## 6.6. Postman

- Tạo thư mục `postman/` trong repository.
- Lưu Postman Collection chứa các API theo nhóm: Auth, Profile, Specialties, Doctors, Schedules, Appointments, Dashboard.
- Tạo Environment mẫu gồm `baseUrl`, `token`, `specialtyId`, `doctorId`, `scheduleId`, `appointmentId`.
- Không lưu mật khẩu thật hoặc token đang sử dụng trong Collection công khai.
- Kiểm thử cả trường hợp thành công và thất bại; cập nhật kết quả tại Mục 9.

**Postman Collection URL:** Bổ sung sau khi xuất và tải lên repository.

---

# 7. WIREFRAME VÀ THIẾT KẾ GIAO DIỆN

## 7.1. Website quản trị

```text
+-----------------------------------------------------------+
| PHÚC CLINIC                         Admin | Đăng xuất     |
+-------------------+---------------------------------------+
| Dashboard         | Tổng bệnh nhân | Bác sĩ | Lịch hẹn     |
| Chuyên khoa       |---------------------------------------|
| Bác sĩ            | Biểu đồ/thống kê lịch hẹn              |
| Lịch làm việc     |                                       |
| Bệnh nhân         | Danh sách lịch hẹn gần đây             |
| Lịch hẹn          | Bệnh nhân | Bác sĩ | Giờ | Trạng thái   |
+-------------------+---------------------------------------+
```

## 7.2. Android

```text
+--------------------------------+
| PHÚC CLINIC                    |
| Xin chào, bệnh nhân            |
|--------------------------------|
| Tìm chuyên khoa / bác sĩ       |
|                                |
| [Chuyên khoa nổi bật]          |
| [Danh sách bác sĩ]             |
|                                |
| Lịch hẹn sắp tới               |
| Bác sĩ | Ngày giờ | Số thứ tự  |
|--------------------------------|
| Trang chủ | Lịch hẹn | Cá nhân |
+--------------------------------+
```

## 7.3. Phong cách thiết kế

- Thương hiệu: **PHÚC CLINIC – SMART HEALTH**.
- Màu chủ đạo: xanh ngọc, xanh dương và tím gradient.
- Giao diện hiện đại, rõ ràng, dễ thao tác.
- Website responsive; Android ưu tiên bố cục gọn, dễ đọc.
- Hiển thị trạng thái lịch hẹn bằng nhãn màu và nội dung chữ, không chỉ dựa vào màu sắc.
- Thông tin bác sĩ và chuyên khoa trình bày nhất quán trên cả hai nền tảng.
- Dòng nhận diện: **Designed by Võ Thành Phúc**.

---

# 8. KIẾN TRÚC HỆ THỐNG VÀ TỔ CHỨC MÃ NGUỒN

## 8.1. Kiến trúc tổng thể

```text
          WEBSITE (Pug/HTML/CSS/JS)
                     |
                     | HTTPS / JSON
                     v
          NODEJS + EXPRESS REST API
                 MVC + Services
                     ^
                     | HTTPS / JSON
                     |
          ANDROID (React Native/Expo)
                     |
                     v
              MONGODB ATLAS
          Dữ liệu tập trung dùng chung
```

- Website và Android gọi chung REST API.
- Backend chịu trách nhiệm xác thực, phân quyền, validation và quy tắc nghiệp vụ.
- MongoDB Atlas là nơi lưu trữ dữ liệu tập trung.
- Website không kết nối MongoDB trực tiếp từ trình duyệt.
- Android chỉ lưu API base URL và token cần thiết; tuyệt đối không chứa MongoDB URI.

## 8.2. Tổ chức Backend đề xuất

```text
FinalExam/
├── backend/
│   ├── src/
│   │   ├── config/          # Kết nối MongoDB, cấu hình môi trường
│   │   ├── models/          # User, Specialty, Doctor, Patient...
│   │   ├── routes/          # Khai báo endpoint
│   │   ├── controllers/     # Nhận request, trả response
│   │   ├── services/        # Quy tắc nghiệp vụ dùng chung
│   │   ├── middleware/      # JWT, phân quyền, validation, error
│   │   ├── views/           # Pug
│   │   ├── public/          # CSS, JS, hình ảnh
│   │   └── app.js
│   ├── .env.example
│   └── package.json
├── mobile/
│   ├── src/
│   │   ├── screens/
│   │   ├── components/
│   │   ├── navigation/
│   │   ├── services/
│   │   ├── hooks/
│   │   └── storage/
│   └── package.json
├── postman/
│   ├── PHUC-CLINIC.postman_collection.json
│   └── PHUC-CLINIC.postman_environment.json
├── README.md
└── DOC.md
```

## 8.3. Luồng xử lý một thao tác đặt lịch

```text
Bệnh nhân nhấn "Đặt lịch"
        ↓
Booking Screen kiểm tra dữ liệu nhập
        ↓
appointmentService gọi POST /api/appointments
        ↓
JWT Middleware xác thực token
        ↓
Role Middleware kiểm tra PATIENT
        ↓
Appointment Controller nhận request
        ↓
Appointment Service kiểm tra lịch, sức chứa, quyền
        ↓
Appointment Model thao tác MongoDB
        ↓
Backend cấp queueNumber và lưu phiếu hẹn
        ↓
API trả JSON + HTTP 201
        ↓
Android cập nhật state và hiển thị lịch hẹn
```

**Nguyên tắc phân chia trách nhiệm:** UI hiển thị và gửi yêu cầu; backend là nơi quyết định quyền, trạng thái, số thứ tự, sức chứa và tính hợp lệ của dữ liệu.

## 8.4. Bảo mật

- Dùng bcrypt để băm mật khẩu trước khi lưu.
- JWT có thời hạn; backend xác minh chữ ký và thời hạn token.
- Phân quyền ADMIN/PATIENT tại middleware.
- Kiểm tra quyền sở hữu lịch hẹn ở backend.
- Chỉ cho phép cập nhật các trường nằm trong danh sách cho phép.
- Kiểm tra dữ liệu đầu vào và ObjectId.
- Dùng HTTPS khi triển khai.
- Đưa `MONGODB_URI`, `JWT_SECRET`, `PORT` vào biến môi trường.
- Có `.env.example`; file `.env` thật phải nằm trong `.gitignore`.
- Không commit mật khẩu, token, API secret hoặc dữ liệu bệnh nhân thật.
- Dùng dữ liệu giả lập trong quá trình học tập và demo.

---

# 9. KẾ HOẠCH THỰC HIỆN, KIỂM THỬ VÀ NGHIỆM THU

## 9.1. Kế hoạch theo giai đoạn

| Giai đoạn | Backend/Website | React Native/Android | Kết quả cần đạt |
|---|---|---|---|
| 1. Phân tích | Chốt bài toán, vai trò, collection, trạng thái, API Contract. | Phác thảo màn hình, điều hướng và dữ liệu mẫu. | Hoàn thành DOC.md. |
| 2. Xây dựng Backend | Tạo Express, kết nối MongoDB, MVC, auth, CRUD và phân quyền. | Khởi tạo Expo, component, navigation và các màn hình cơ bản. | API chạy và UI điều hướng được. |
| 3. Kiểm thử API | Hoàn thiện API, Postman, validation và xử lý lỗi. | Tạo services gọi API, đăng nhập, đặt lịch, xem lịch hẹn. | Dữ liệu thật từ API hiển thị trên app. |
| 4. Hoàn thiện Website | Dashboard, quản lý chuyên khoa/bác sĩ/lịch/bệnh nhân/lịch hẹn. | Loading/Empty/Error, hồ sơ, tính năng thiết bị. | Hai nền tảng dùng chung dữ liệu. |
| 5. Tích hợp | Kiểm tra quyền, xung đột lịch và sức chứa. | Kiểm thử luồng đặt/đổi/hủy và tải lại dữ liệu. | Luồng dữ liệu hai chiều hoạt động. |
| 6. Triển khai | Deploy backend/website lên Render, cấu hình biến môi trường và HTTPS. | Cấu hình API production, build APK. | Website/API truy cập được; APK cài chạy được. |
| 7. Nghiệm thu | Hoàn thiện tài liệu, Postman và GitHub. | Demo trên Android, chuẩn bị bảo vệ. | Đầy đủ sản phẩm và minh chứng. |

## 9.2. Kịch bản kiểm thử

| Mã | Tình huống | Thao tác kiểm thử | Kết quả mong đợi |
|---|---|---|---|
| T01 | Đăng ký | Đăng ký tài khoản với dữ liệu hợp lệ. | Tạo tài khoản thành công; mật khẩu được băm. |
| T02 | Đăng nhập | Đăng nhập đúng/sai mật khẩu. | Đúng trả token; sai trả 401. |
| T03 | Phân quyền | PATIENT gọi API chỉ dành cho ADMIN. | Trả 403; dữ liệu không bị thay đổi. |
| T04 | Chuyên khoa | ADMIN thêm, sửa, xóa và xem chuyên khoa. | CRUD hoạt động đúng. |
| T05 | Bác sĩ | ADMIN tạo bác sĩ với specialtyId hợp lệ/không hợp lệ. | Hợp lệ tạo thành công; ID sai trả lỗi phù hợp. |
| T06 | Lịch làm việc | Tạo lịch có giờ kết thúc trước giờ bắt đầu hoặc capacity không hợp lệ. | Backend từ chối dữ liệu. |
| T07 | Đặt lịch | PATIENT đặt lịch còn chỗ. | Tạo appointment, cấp queueNumber, trạng thái pending. |
| T08 | Hết sức chứa | Đặt lịch khi capacity đã đạt giới hạn. | Trả 409; không tạo lịch vượt sức chứa. |
| T09 | Đặt đồng thời | Gửi nhiều yêu cầu đặt lịch vào chỗ cuối cùng. | Không vượt capacity, không cấp số thứ tự trùng. |
| T10 | Xem lịch cá nhân | PATIENT gọi danh sách lịch hẹn. | Chỉ trả lịch của chính bệnh nhân. |
| T11 | Truy cập trái phép | PATIENT thay ID để xem/sửa/hủy lịch của người khác. | Trả 403 hoặc 404 theo chính sách; dữ liệu không đổi. |
| T12 | Đổi lịch | Đổi sang lịch mới còn chỗ và lịch mới hết chỗ. | Lịch hợp lệ đổi thành công; lịch hết chỗ bị từ chối. |
| T13 | Hủy lịch | Hủy lịch pending/confirmed và thử hủy lịch completed. | Lịch đủ điều kiện chuyển cancelled; lịch completed bị từ chối. |
| T14 | Trạng thái | ADMIN cập nhật pending → confirmed → checked-in → completed. | Chỉ chuyển trạng thái hợp lệ. |
| T15 | Token | Gọi API khi thiếu token hoặc token hết hạn. | Trả 401. |
| T16 | ID không hợp lệ | Gọi API với ObjectId sai định dạng/không tồn tại. | Trả 400 hoặc 404 phù hợp; server không crash. |
| T17 | Danh sách rỗng | Tìm kiếm không có kết quả. | Trả 200 với mảng rỗng và UI hiển thị Empty State. |
| T18 | Mất mạng | Tắt mạng khi tải dữ liệu hoặc gửi đặt lịch trên Android. | Hiển thị lỗi rõ ràng, không crash, không tự gửi lặp. |
| T19 | Đồng bộ hai nền tảng | ADMIN thay đổi dữ liệu trên Website; PATIENT tải lại Android. | Android nhận dữ liệu mới từ cùng API. |
| T20 | APK/HTTPS | Cài APK và đăng nhập bằng API production. | APK chạy, không phụ thuộc localhost. |

## 9.3. Bảng kết quả kiểm thử

Cập nhật bảng này sau khi chạy thực tế; không đánh dấu PASS khi chưa kiểm thử.

| Mã test | Kết quả | Minh chứng |
|---|---|---|
| T01 – T05 | Chưa kiểm thử | Bổ sung ảnh Postman/log. |
| T06 – T10 | Chưa kiểm thử | Bổ sung ảnh Postman/log. |
| T11 – T15 | Chưa kiểm thử | Bổ sung ảnh Postman/log. |
| T16 – T20 | Chưa kiểm thử | Bổ sung ảnh Website/Android/Postman. |

## 9.4. Checklist nghiệm thu

### Backend và Website
- [ ] Có cấu trúc MVC, routes, controllers, models, middleware.
- [ ] Có tối thiểu 3 collection nghiệp vụ (không tính users).
- [ ] Có CRUD, tìm kiếm và lọc.
- [ ] Có tối thiểu 15 API hoạt động.
- [ ] Có xác thực JWT và phân quyền ADMIN/PATIENT.
- [ ] Có tối thiểu 5 trang Website chức năng.
- [ ] Website responsive.
- [ ] Postman Collection import và chạy được.
- [ ] Backend/Website triển khai qua HTTPS.

### React Native và Android
- [ ] Có tối thiểu 5 màn hình chức năng.
- [ ] Có navigation và truyền tham số màn hình.
- [ ] Có component, props, state và hooks.
- [ ] Có services gọi REST API.
- [ ] Có đăng nhập an toàn.
- [ ] Có CRUD ít nhất một phân hệ (lịch hẹn).
- [ ] Có trạng thái Loading, Empty và Error.
- [ ] Có ít nhất một tính năng thiết bị được kiểm thử.
- [ ] APK cài đặt và chạy được trên Android.

### Hồ sơ nộp
- [ ] GitHub repository có đầy đủ `backend/`, `mobile/`, `postman/`.
- [ ] Có `README.md` hướng dẫn cài đặt và chạy.
- [ ] Có `DOC.md` phân tích, thiết kế và kết quả kiểm thử.
- [ ] Có `.env.example`, không công khai `.env` thật.
- [ ] Có link Website và API production.
- [ ] Có APK hoặc link tải APK.
- [ ] Có tài khoản demo ADMIN và PATIENT dùng dữ liệu giả lập.
- [ ] Có ảnh minh chứng và video demo.
- [ ] Đã kiểm tra không đưa bí mật hoặc dữ liệu cá nhân thật lên GitHub.

## 9.5. Nội dung trình bày khi bảo vệ

1. Giới thiệu bài toán, mục tiêu và hai nền tảng.
2. Trình bày vai trò ADMIN/PATIENT và luồng đặt lịch.
3. Giải thích các collection MongoDB và quan hệ dữ liệu.
4. Demo Website: dashboard, quản lý chuyên khoa, bác sĩ, lịch làm việc và lịch hẹn.
5. Demo Android: đăng nhập, tìm bác sĩ, đặt lịch, xem số thứ tự và trạng thái.
6. Dùng Postman kiểm thử API thành công và các trường hợp lỗi.
7. Giải thích luồng xử lý từ giao diện → service → API → middleware → controller → model → MongoDB → response.
8. Thực hiện một chỉnh sửa nhỏ theo yêu cầu giảng viên và kiểm thử lại.

---

## LỊCH SỬ CẬP NHẬT TÀI LIỆU

| Phiên bản | Nội dung |
|---|---|
| 1.0 | Khởi tạo tài liệu phân tích và thiết kế dự án PHÚC CLINIC – SMART HEALTH. |
|  | Các API, wireframe và kịch bản kiểm thử sẽ được cập nhật theo chức năng triển khai thực tế. |

**Sinh viên thực hiện:** Võ Thành Phúc  
**Dự án:** PHÚC CLINIC – SMART HEALTH
