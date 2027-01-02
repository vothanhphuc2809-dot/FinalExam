<div align="center">

# 🏥 PHÚC CLINIC – SMART HEALTH

## TÀI LIỆU PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG

### HỆ THỐNG QUẢN LÝ PHÒNG KHÁM VÀ ĐẶT LỊCH KHÁM TRỰC TUYẾN

### DỰ ÁN KẾT THÚC MÔN NODEJS & REACT NATIVE

**CHỦ ĐỀ 29 – CLINIC BOOKING**

---

**Sinh viên thực hiện: Võ Thành Phúc**

**Mã sinh viên: CDCNTT18A22**

**Lớp: CDCNTT18A**

**Năm thực hiện: 2026–2027**

---

*Chăm sóc tận tâm – Đặt lịch dễ dàng – Quản lý thông minh*

</div>

---

# THÔNG TIN CHUNG

| Nội dung | Thông tin |
|---|---|
| Tên dự án | PHÚC CLINIC – SMART HEALTH |
| Chủ đề | 29 – Clinic Booking |
| Sinh viên | Võ Thành Phúc |
| MSSV | CDCNTT18A22 |
| Lớp | CDCNTT18A |
| Môn học | NodeJS & React Native |
| Hình thức | Dự án cá nhân |
| Backend | NodeJS – ExpressJS |
| Website | HTML – CSS – JavaScript – Pug |
| Mobile | React Native – Expo |
| Database | MongoDB Atlas |
| Kiến trúc | MVC kết hợp REST API |
| Xác thực | JWT |
| Triển khai | Render – EAS Build |
| Công cụ kiểm thử | Postman |

# ĐƯỜNG DẪN SẢN PHẨM

| STT | Thành phần | Liên kết |
|---|---|---|
| 01 | GitHub | [Mã nguồn dự án](https://github.com/vothanhphuc2809-dot/FinalExam) |
| 02 | Website quản trị | [PHÚC CLINIC](https://finalexam-gkag.onrender.com/login) |
| 03 | Backend | [Render](https://finalexam-gkag.onrender.com) |
| 04 | Expo | [Expo Project](https://expo.dev/accounts/thanhphuc79/projects/mobile) |
| 05 | APK Android | [Tải ứng dụng](https://expo.dev/accounts/thanhphuc79/projects/mobile/builds/7fe40763-15c7-427f-8ccf-0f65522b8dba) |
| 06 | Postman Collection | [24 yêu cầu kiểm thử](./PHUC-CLINIC.postman_collection.json) |
| 07 | Postman Environment | [Biến môi trường](./PHUC-CLINIC.postman_environment.json) |
| 08 | Tài liệu kiểm thử | [KIEM-THU-29.md](./KIEM-THU-29.md) |
| 09 | Hướng dẫn và 34 ảnh minh chứng | [README.md](./README.md) |
| 10 | Video Demo | [🎬 Xem video demo PHÚC CLINIC](https://drive.google.com/file/d/1OsjUw1TQBokOdAVOOVMuwSNt2cl0UWY3/view?usp=sharing) |

---

# MỤC LỤC

1. Mô tả bài toán.
2. Xác định vai trò người dùng.
3. Mô tả luồng hoạt động của hệ thống.
4. Xác định các chức năng.
5. Tổ chức dữ liệu MongoDB.
6. Thiết kế REST API và API Contract.
7. Thiết kế giao diện và điều hướng.
8. Xây dựng kiến trúc hệ thống.
9. Kế hoạch thực hiện, kiểm thử và nghiệm thu.

---

# 1. MÔ TẢ BÀI TOÁN

## 1.1. Bối cảnh thực tế

Hiện nay, nhu cầu khám và chăm sóc sức khỏe ngày càng tăng. Nhiều phòng khám vẫn tiếp nhận thông tin bệnh nhân thông qua điện thoại, sổ ghi chép hoặc đăng ký trực tiếp tại quầy.

Phương thức quản lý thủ công có thể gây ra nhiều khó khăn trong việc sắp xếp lịch làm việc, quản lý thông tin bệnh nhân và theo dõi tình trạng tiếp nhận.

Bệnh nhân thường phải đến phòng khám để đăng ký, chờ lấy số thứ tự hoặc liên hệ trực tiếp để biết thời gian làm việc của bác sĩ.

Đối với phòng khám, việc quản lý lịch làm việc và phiếu hẹn bằng phương pháp thủ công dễ dẫn đến tình trạng trùng lịch, vượt quá số lượng bệnh nhân trong một ca hoặc khó tra cứu thông tin.

Xuất phát từ những nhu cầu trên, dự án PHÚC CLINIC – SMART HEALTH được xây dựng nhằm hỗ trợ quản lý phòng khám và đặt lịch khám trực tuyến.

## 1.2. Những vấn đề cần giải quyết

| STT | Vấn đề thực tế | Giải pháp đề xuất |
|---|---|---|
| 01 | Bệnh nhân phải đăng ký trực tiếp | Đặt lịch thông qua ứng dụng Android |
| 02 | Khó tra cứu thông tin bác sĩ | Cung cấp danh sách và thông tin bác sĩ |
| 03 | Khó quản lý thời gian khám | Quản lý lịch làm việc theo ngày và ca |
| 04 | Bệnh nhân đặt trùng lịch | Kiểm tra phiếu hẹn trước khi tạo |
| 05 | Số lượng bệnh nhân vượt giới hạn | Quản lý sức chứa từng ca khám |
| 06 | Khó theo dõi số thứ tự | Tự động cấp số thứ tự |
| 07 | Khó theo dõi trạng thái khám | Cập nhật trạng thái phiếu hẹn |
| 08 | Dữ liệu quản lý phân tán | Sử dụng MongoDB Atlas tập trung |
| 09 | Khó kiểm soát quyền truy cập | Xác thực JWT và phân quyền |
| 10 | Khó tổng hợp hoạt động | Dashboard thống kê |

## 1.3. Mục tiêu tổng quát

Xây dựng hệ thống quản lý phòng khám gồm Website quản trị và ứng dụng Android, sử dụng chung một Backend REST API và cơ sở dữ liệu MongoDB Atlas.

Hệ thống hỗ trợ bệnh nhân thực hiện các nghiệp vụ đặt lịch và hỗ trợ quản trị viên quản lý hoạt động tiếp nhận bệnh nhân.

## 1.4. Mục tiêu cụ thể

### Đối với Website

- Quản lý tài khoản và thông tin cá nhân.
- Quản lý chuyên khoa.
- Quản lý bác sĩ.
- Quản lý bệnh nhân.
- Quản lý lịch làm việc.
- Quản lý phiếu hẹn.
- Cập nhật trạng thái tiếp nhận.
- Tổng hợp số liệu hoạt động.

### Đối với Android

- Đăng ký và đăng nhập tài khoản.
- Xem thông tin chuyên khoa.
- Xem thông tin bác sĩ.
- Lựa chọn ca khám.
- Đặt lịch trực tuyến.
- Đổi hoặc hủy lịch hẹn.
- Theo dõi số thứ tự.
- Xem lịch sử cuộc hẹn.
- Quản lý hồ sơ cá nhân.

### Đối với Backend

- Cung cấp REST API.
- Quản lý dữ liệu tập trung.
- Xử lý nghiệp vụ đặt lịch.
- Xác thực người dùng.
- Phân quyền truy cập.
- Kiểm tra dữ liệu đầu vào.
- Xử lý lỗi tập trung.
- Đảm bảo tính nhất quán của dữ liệu.

## 1.5. Đối tượng sử dụng

- Quản trị viên phòng khám.
- Bệnh nhân có nhu cầu đặt lịch khám.

## 1.6. Lợi ích của hệ thống

### Đối với bệnh nhân

- Chủ động lựa chọn bác sĩ.
- Chủ động lựa chọn thời gian khám.
- Giảm thời gian đăng ký tại quầy.
- Dễ dàng theo dõi phiếu hẹn.
- Có thể tra cứu thông tin cá nhân.

### Đối với phòng khám

- Quản lý dữ liệu tập trung.
- Hạn chế sai sót trong quá trình tiếp nhận.
- Kiểm soát số lượng bệnh nhân theo từng ca.
- Hỗ trợ tra cứu thông tin nhanh chóng.
- Theo dõi tình hình hoạt động của phòng khám.

## 1.7. Phạm vi và giới hạn

Dự án tập trung vào nghiệp vụ quản lý phòng khám và đặt lịch khám.

Các nội dung ngoài phạm vi phiên bản hiện tại gồm:

- Thanh toán trực tuyến.
- Chẩn đoán bệnh tự động.
- Kê đơn thuốc điện tử.
- Quản lý bảo hiểm y tế.
- Tư vấn khám bệnh qua video.
- Quản lý bệnh án điện tử chuyên sâu.

Dữ liệu sử dụng trong dự án là dữ liệu giả lập phục vụ mục đích học tập.

### 1.8. Sơ đồ phạm vi hệ thống

Sơ đồ dưới đây xác định ranh giới giữa hai ứng dụng khách, Backend và dịch vụ lưu trữ. Website dành cho quản trị viên; ứng dụng Android dành cho bệnh nhân. Hai nền tảng không truy cập MongoDB trực tiếp mà trao đổi thông qua REST API.

```mermaid
flowchart LR
    subgraph Client[Phạm vi ứng dụng người dùng]
      W[Website quản trị<br/>Admin]
      M[Ứng dụng Android<br/>Patient]
      P[Postman<br/>Kiểm thử API]
    end
    subgraph Server[Phạm vi máy chủ]
      API[Node.js + Express<br/>REST API]
      AUTH[JWT + Middleware<br/>Phân quyền]
      MVC[Controller + Model]
    end
    DB[(MongoDB Atlas)]
    W -->|HTTPS / JSON| API
    M -->|HTTPS / JSON| API
    P -->|HTTP Request| API
    API --> AUTH --> MVC --> DB
```

**Trong phạm vi:** tài khoản, chuyên khoa, bác sĩ, bệnh nhân, ca khám, phiếu hẹn, thống kê và đồng bộ dữ liệu giữa Website – Android.

**Ngoài phạm vi:** thanh toán, hồ sơ bệnh án chuyên sâu, kê đơn điện tử, chẩn đoán tự động và tư vấn video.

---

# 2. XÁC ĐỊNH VAI TRÒ NGƯỜI DÙNG

## 2.1. Danh sách tác nhân

| Tác nhân | Vai trò trong hệ thống | Nền tảng chính |
|---|---|---|
| Admin | Quản trị và xử lý hoạt động phòng khám | Website |
| Patient | Đăng ký và theo dõi lịch khám cá nhân | Android |

## 2.2. Quản trị viên – Admin

Quản trị viên chịu trách nhiệm quản lý dữ liệu của phòng khám và xử lý các yêu cầu đặt lịch từ bệnh nhân.

Các quyền chính:

- Đăng nhập hệ thống.
- Xem Dashboard.
- Xem danh sách bệnh nhân.
- Thêm, sửa, xóa chuyên khoa.
- Thêm, sửa, xóa bác sĩ.
- Thêm, sửa, xóa lịch làm việc.
- Xem toàn bộ phiếu hẹn.
- Xác nhận lịch khám.
- Tiếp nhận bệnh nhân.
- Cập nhật trạng thái hoàn thành.
- Hủy phiếu hợp lệ.
- Cập nhật hồ sơ cá nhân.

## 2.3. Bệnh nhân – Patient

Bệnh nhân sử dụng ứng dụng Android để tìm kiếm thông tin và thực hiện các nghiệp vụ liên quan đến lịch khám cá nhân.

Các quyền theo thiết kế:

- Đăng ký tài khoản.
- Đăng nhập.
- Xem chuyên khoa.
- Xem danh sách bác sĩ.
- Xem chi tiết bác sĩ.
- Xem ca khám.
- Đặt lịch khám.
- Đổi lịch khám.
- Hủy lịch khám.
- Xem phiếu hẹn cá nhân.
- Xem số thứ tự.
- Theo dõi trạng thái cuộc hẹn.
- Cập nhật hồ sơ cá nhân.
- Đăng xuất.

## 2.4. Ma trận phân quyền API

| Chức năng | Admin | Patient |
|---|:---:|:---:|
| Đăng nhập | ✅ | ✅ |
| Xem hồ sơ cá nhân | ✅ | ✅ |
| Cập nhật hồ sơ cá nhân | ✅ | ✅ |
| Xem Dashboard quản trị | ✅ | ❌ |
| Xem chuyên khoa | ✅ | ✅ |
| Quản lý chuyên khoa | ✅ | ❌ |
| Xem bác sĩ | ✅ | ✅ |
| Quản lý bác sĩ | ✅ | ❌ |
| Xem lịch khám | ✅ | ✅ |
| Quản lý lịch khám | ✅ | ❌ |
| Xem danh sách bệnh nhân | ✅ | ❌ |
| Đặt lịch bằng hồ sơ bệnh nhân | ❌ | ✅ |
| Xem toàn bộ phiếu hẹn | ✅ | ❌ |
| Xem phiếu hẹn thuộc quyền truy cập | ✅ | ✅ |
| Đổi lịch hợp lệ | ✅ | ✅ |
| Hủy lịch hợp lệ | ✅ | ✅ |
| Xác nhận phiếu hẹn | ✅ | ❌ |
| Tiếp nhận bệnh nhân | ✅ | ❌ |
| Hoàn thành khám | ✅ | ❌ |

## 2.5. Sơ đồ chức năng theo vai trò

```mermaid
flowchart TD
    A[Người sử dụng] --> B[Quản trị viên]
    A --> C[Bệnh nhân]

    B --> D[Quản lý danh mục]
    B --> E[Quản lý lịch khám]
    B --> F[Xử lý phiếu hẹn]
    B --> G[Thống kê]

    D --> H[Chuyên khoa]
    D --> I[Bác sĩ]
    D --> J[Bệnh nhân]

    C --> K[Tra cứu bác sĩ]
    C --> L[Đặt lịch khám]
    C --> M[Theo dõi phiếu hẹn]
    C --> N[Quản lý hồ sơ]

    M --> O[Đổi lịch]
    M --> P[Hủy lịch]
    M --> Q[Xem lịch sử]
```

## 2.6. Nguyên tắc phân quyền

- Mỗi tài khoản có vai trò được lưu trong cơ sở dữ liệu.
- Backend xác minh JWT trước khi xử lý API được bảo vệ.
- Quyền quản trị được kiểm tra tại Middleware.
- Bệnh nhân chỉ được truy cập dữ liệu phiếu hẹn của mình.
- Người dùng không thể tự thay đổi vai trò thông qua API cập nhật hồ sơ.
- Máy chủ kiểm tra quyền truy cập độc lập với giao diện.

### 2.7. Điều kiện và giới hạn quyền của từng vai trò

| Vai trò | Điều kiện được phép | Giới hạn bắt buộc tại Backend |
|---|---|---|
| Khách chưa đăng nhập | Đăng ký, đăng nhập và các API công khai nếu có | Không được đọc hồ sơ, lịch hẹn hoặc dữ liệu quản trị |
| Patient | JWT hợp lệ, tài khoản tồn tại và đang được phép sử dụng | Chỉ xem/sửa/hủy phiếu thuộc quyền sở hữu; không được thay đổi role, patientId hoặc trạng thái quản trị |
| Admin | JWT hợp lệ và role trong cơ sở dữ liệu là admin | Chỉ thao tác nghiệp vụ quản trị; thao tác xóa phải tuân thủ ràng buộc liên kết dữ liệu |

**Nguyên tắc kiểm tra:** không tin role, userId hoặc patientId do Client tự gửi. Backend phải lấy danh tính từ JWT đã xác minh và truy vấn quyền sở hữu từ dữ liệu máy chủ. Với ID không đúng định dạng, trả lỗi 400; với tài nguyên không tồn tại hoặc nằm ngoài phạm vi người dùng, trả 404 hoặc 403 theo chính sách API được triển khai.

**Giới hạn nghiệp vụ:** Patient không được xác nhận, tiếp nhận hoặc hoàn thành lịch khám; Admin không được giả mạo chủ sở hữu phiếu. Mọi thao tác đổi/hủy phải kiểm tra trạng thái hiện tại, thời gian khám và sức chứa ca mới.

---

# 3. MÔ TẢ LUỒNG HOẠT ĐỘNG CỦA HỆ THỐNG

## 3.1. Luồng hoạt động tổng thể

1. Quản trị viên đăng nhập Website.
2. Quản trị viên tạo chuyên khoa.
3. Quản trị viên thêm thông tin bác sĩ.
4. Quản trị viên tạo lịch làm việc.
5. Backend lưu thông tin vào MongoDB.
6. Bệnh nhân đăng nhập ứng dụng Android.
7. Android lấy danh sách bác sĩ và lịch khám từ Backend.
8. Bệnh nhân lựa chọn ca khám và nhập lý do.
9. Backend kiểm tra điều kiện đặt lịch.
10. Hệ thống tạo phiếu hẹn và cấp số thứ tự.
11. Quản trị viên xem phiếu trên Website.
12. Quản trị viên xác nhận và tiếp nhận bệnh nhân.
13. Bệnh nhân tải lại danh sách để theo dõi trạng thái.
14. Quản trị viên cập nhật trạng thái hoàn thành.

## 3.2. Sơ đồ hoạt động tổng thể

```mermaid
flowchart TD
    A[Admin tạo chuyên khoa] --> B[Thêm bác sĩ]
    B --> C[Tạo lịch khám]
    C --> D[(MongoDB Atlas)]
    D --> E[Android tải dữ liệu]
    E --> F[Bệnh nhân chọn bác sĩ]
    F --> G[Chọn ca khám]
    G --> H[Gửi yêu cầu đặt lịch]
    H --> I{Dữ liệu hợp lệ?}

    I -->|Không| J[Thông báo lỗi]
    J --> G

    I -->|Có| K[Tạo phiếu hẹn]
    K --> L[Cấp số thứ tự]
    L --> M[Admin xác nhận]
    M --> N[Tiếp nhận bệnh nhân]
    N --> O[Hoàn thành khám]
    O --> P[Bệnh nhân xem kết quả]
```

## 3.3. Luồng đăng ký tài khoản

| Bước | Tác nhân | Hoạt động |
|---|---|---|
| 1 | Bệnh nhân | Mở màn hình đăng ký |
| 2 | Bệnh nhân | Nhập họ tên, email, mật khẩu, số điện thoại |
| 3 | Android | Gửi POST /api/auth/register |
| 4 | Backend | Kiểm tra dữ liệu đầu vào |
| 5 | Backend | Kiểm tra email trùng |
| 6 | Backend | Băm mật khẩu |
| 7 | MongoDB | Lưu tài khoản và hồ sơ bệnh nhân |
| 8 | Android | Thông báo kết quả đăng ký |

### Điều kiện xử lý

- Họ tên không được để trống.
- Email phải đúng định dạng.
- Email chưa được sử dụng.
- Mật khẩu đăng ký có tối thiểu 8 ký tự.
- Mật khẩu không vượt quá 72 byte theo kiểm tra của Backend.

## 3.4. Luồng đăng nhập

```mermaid
sequenceDiagram
    actor U as Người dùng
    participant UI as Website hoặc Android
    participant API as Backend
    participant DB as MongoDB

    U->>UI: Nhập email và mật khẩu
    UI->>API: POST /api/auth/login
    API->>DB: Tìm tài khoản
    DB-->>API: Thông tin tài khoản
    API->>API: Kiểm tra mật khẩu

    alt Thông tin hợp lệ
        API->>API: Tạo JWT
        API-->>UI: Token và thông tin người dùng
        UI-->>U: Hiển thị chức năng phù hợp
    else Thông tin sai
        API-->>UI: Thông báo lỗi
        UI-->>U: Yêu cầu đăng nhập lại
    end
```

## 3.5. Luồng đặt lịch khám

### Luồng ngoại lệ và xử lý khi đặt lịch thất bại

```mermaid
flowchart TD
 A[Bệnh nhân gửi yêu cầu đặt lịch] --> B{JWT hợp lệ?}
 B -->|Không| E1[401 - Yêu cầu đăng nhập lại]
 B -->|Có| C{Dữ liệu hợp lệ?}
 C -->|Không| E2[400 - Trả lỗi validation]
 C -->|Có| D{Ca khám tồn tại và còn hiệu lực?}
 D -->|Không| E3[404 hoặc 409 - Không thể đặt ca]
 D -->|Có| F{Còn chỗ và không trùng lịch?}
 F -->|Không| E4[409 - Ca đầy hoặc trùng lịch]
 F -->|Có| G[Ghi phiếu và cập nhật số lượng]
 G --> H{Giao dịch thành công?}
 H -->|Không| E5[500 - Rollback, không ghi dở dang]
 H -->|Có| I[201 - Trả phiếu hẹn]
```

| Tình huống | Phản hồi dự kiến | Hành vi dữ liệu bắt buộc |
|---|---|---|
| Thiếu scheduleId/reason hoặc sai kiểu | 400 | Không tạo Appointment, không tăng bookedCount |
| ID sai định dạng | 400 | Không truy vấn/cập nhật dữ liệu |
| Ca không tồn tại | 404 | Không thay đổi dữ liệu |
| Ca đã qua, ngừng hoạt động hoặc đã đầy | 409 hoặc 400 theo quy ước API | Không tạo phiếu |
| Bệnh nhân đã có lịch trùng theo quy tắc hệ thống | 409 | Giữ nguyên dữ liệu cũ |
| Hai yêu cầu tranh chỗ cuối | Một yêu cầu thành công; yêu cầu còn lại nhận 409 | bookedCount không vượt capacity |
| Lỗi ghi dữ liệu | 500 | Rollback hoặc cơ chế bù trừ; không để phiếu và số chỗ lệch nhau |

Mã HTTP thực tế phải được đối chiếu với Controller hiện hành trước khi chốt tài liệu; bảng trên mô tả hợp đồng mong đợi.

### Điều kiện trước

- Bệnh nhân đã đăng nhập.
- Có hồ sơ bệnh nhân.
- Bác sĩ đang hoạt động.
- Ca khám còn hiệu lực.
- Ca khám chưa đầy.
- Người dùng chưa đặt trùng ca khám.

### Luồng xử lý chính

1. Bệnh nhân chọn bác sĩ.
2. Android truy vấn danh sách lịch khám.
3. Bệnh nhân chọn ca khám.
4. Bệnh nhân nhập lý do khám.
5. Android gửi `POST /api/appointments`.
6. Middleware xác thực JWT.
7. Controller kiểm tra hồ sơ bệnh nhân.
8. Backend kiểm tra lịch trùng.
9. Backend kiểm tra sức chứa và thời gian.
10. Hệ thống cập nhật số lượt đã đặt.
11. Hệ thống cấp số thứ tự.
12. MongoDB lưu phiếu hẹn.
13. Backend trả HTTP 201.
14. Android hiển thị kết quả.

### Sơ đồ tuần tự đặt lịch

```mermaid
sequenceDiagram
    actor P as Bệnh nhân
    participant M as Android
    participant A as REST API
    participant D as MongoDB

    P->>M: Chọn ca và nhập lý do
    M->>A: POST /api/appointments
    A->>A: Xác thực JWT
    A->>D: Kiểm tra hồ sơ và lịch trùng
    D-->>A: Kết quả kiểm tra
    A->>D: Kiểm tra và giữ chỗ

    alt Ca khám hợp lệ
        A->>D: Cấp số và tạo phiếu
        D-->>A: Phiếu hẹn mới
        A-->>M: HTTP 201
        M-->>P: Hiển thị phiếu hẹn
    else Ca không hợp lệ
        A-->>M: HTTP 400 hoặc 409
        M-->>P: Thông báo lỗi
    end
```

## 3.6. Luồng đổi lịch khám

### Điều kiện

- Phiếu hẹn tồn tại.
- Người thao tác có quyền truy cập.
- Phiếu đang ở trạng thái pending hoặc confirmed.
- Ca khám mới hợp lệ và còn chỗ.

### Các bước xử lý

1. Người dùng chọn phiếu cần đổi.
2. Chọn ca khám mới.
3. Gửi yêu cầu PUT đến API phiếu hẹn.
4. Backend kiểm tra quyền truy cập.
5. Kiểm tra trạng thái phiếu.
6. Kiểm tra ca khám mới.
7. Giữ chỗ tại ca mới.
8. Giảm số lượt đã đặt tại ca cũ.
9. Cập nhật bác sĩ và mã lịch khám.
10. Cấp số thứ tự của ca mới.
11. Chuyển phiếu về trạng thái chờ xác nhận.
12. Trả kết quả cho người dùng.

Việc đổi lịch cập nhật trên cùng một phiếu hẹn.

## 3.7. Luồng hủy lịch khám

1. Bệnh nhân lựa chọn phiếu hẹn.
2. Ứng dụng hiển thị hộp thoại xác nhận.
3. Bệnh nhân đồng ý hủy lịch.
4. Android gửi yêu cầu DELETE.
5. Backend kiểm tra quyền sở hữu.
6. Backend kiểm tra trạng thái phiếu.
7. Chuyển trạng thái sang cancelled.
8. Giảm số lượt đã đặt trong ca khám.
9. Trả kết quả về ứng dụng.

Phiếu hẹn đã hủy được giữ trong cơ sở dữ liệu để phục vụ việc tra cứu lịch sử.

## 3.8. Luồng tiếp nhận bệnh nhân

| Bước | Người thực hiện | Trạng thái |
|---|---|---|
| 1 | Bệnh nhân đặt lịch | pending |
| 2 | Admin xác nhận | confirmed |
| 3 | Admin tiếp nhận | checked-in |
| 4 | Admin hoàn thành | completed |

## 3.9. Quy tắc chuyển trạng thái

```mermaid
stateDiagram-v2
    [*] --> pending
    pending --> confirmed: Xác nhận
    confirmed --> checked_in: Tiếp nhận
    checked_in --> completed: Hoàn thành
    pending --> cancelled: Hủy lịch
    confirmed --> cancelled: Hủy lịch
    confirmed --> pending: Đổi ca
    pending --> pending: Đổi ca
    completed --> [*]
    cancelled --> [*]
```

Trong sơ đồ, checked_in tương ứng với giá trị `checked-in` trong MongoDB.

## 3.10. Đồng bộ dữ liệu hai chiều

| Nguồn thao tác | Hoạt động | Nơi nhận kết quả |
|---|---|---|
| Website | Thêm bác sĩ | Android tải lại danh sách bác sĩ |
| Website | Tạo lịch khám | Android tải lại danh sách ca khám |
| Android | Đặt lịch | Website hiển thị phiếu mới khi tải lại |
| Android | Hủy lịch | Website hiển thị trạng thái đã hủy |
| Website | Xác nhận lịch | Android hiển thị trạng thái mới |
| Website | Hoàn thành khám | Android truy vấn được phiếu hoàn thành |

Dữ liệu được đồng bộ thông qua REST API và cơ sở dữ liệu dùng chung khi các giao diện truy vấn lại.

---

# 4. XÁC ĐỊNH CÁC CHỨC NĂNG

## 4.1. Chức năng Website

| Mã | Chức năng | Mô tả | Vai trò |
|---|---|---|---|
| WEB01 | Đăng nhập | Xác thực tài khoản | Admin |
| WEB02 | Dashboard | Thống kê hoạt động | Admin |
| WEB03 | Chuyên khoa | Quản lý danh mục chuyên khoa | Admin |
| WEB04 | Bác sĩ | Quản lý thông tin bác sĩ | Admin |
| WEB05 | Bệnh nhân | Tra cứu hồ sơ bệnh nhân | Admin |
| WEB06 | Lịch khám | Quản lý ca làm việc | Admin |
| WEB07 | Phiếu hẹn | Theo dõi phiếu hẹn | Admin |
| WEB08 | Xác nhận | Xác nhận yêu cầu đặt lịch | Admin |
| WEB09 | Tiếp nhận | Cập nhật bệnh nhân đã đến | Admin |
| WEB10 | Hoàn thành | Kết thúc quá trình khám | Admin |
| WEB11 | Hồ sơ | Cập nhật thông tin cá nhân | Admin |
| WEB12 | Đăng xuất | Kết thúc phiên làm việc | Admin |

## 4.2. Chức năng ứng dụng Android theo thiết kế

| Mã | Chức năng | Mô tả |
|---|---|---|
| MOB01 | Đăng ký | Tạo tài khoản bệnh nhân |
| MOB02 | Đăng nhập | Xác thực tài khoản |
| MOB03 | Trang chủ | Hiển thị chức năng chính |
| MOB04 | Chuyên khoa | Tra cứu chuyên khoa |
| MOB05 | Danh sách bác sĩ | Xem danh sách bác sĩ |
| MOB06 | Chi tiết bác sĩ | Xem thông tin bác sĩ |
| MOB07 | Lịch khám | Xem và lựa chọn ca khám |
| MOB08 | Đặt lịch | Tạo phiếu hẹn |
| MOB09 | Phiếu hẹn | Xem danh sách cá nhân |
| MOB10 | Đổi lịch | Cập nhật ca khám |
| MOB11 | Hủy lịch | Hủy phiếu hợp lệ |
| MOB12 | Số thứ tự | Theo dõi số thứ tự |
| MOB13 | Lịch sử | Tra cứu phiếu hoàn thành và đã hủy |
| MOB14 | Hồ sơ | Xem và cập nhật thông tin |
| MOB15 | Đăng xuất | Kết thúc phiên đăng nhập |

Các chức năng đổi lịch và lọc lịch sử cần được đối chiếu trên bản APK nộp cuối. Backend đã có API hỗ trợ hai nghiệp vụ này.

## 4.3. Chức năng CRUD

| Phân hệ | Create | Read | Update | Delete |
|---|:---:|:---:|:---:|:---:|
| Chuyên khoa | ✅ | ✅ | ✅ | ✅ |
| Bác sĩ | ✅ | ✅ | ✅ | ✅ |
| Lịch khám | ✅ | ✅ | ✅ | ✅ |
| Phiếu hẹn qua API | ✅ | ✅ | ✅ | ✅ |
| Hồ sơ cá nhân | Qua đăng ký | ✅ | ✅ | — |

### CRUD phân hệ phiếu hẹn trên Android

| Thao tác | Nghiệp vụ | API |
|---|---|---|
| Create | Đặt lịch khám | POST /appointments |
| Read | Xem phiếu hẹn | GET /appointments |
| Update | Đổi lịch khám | PUT /appointments/:id |
| Delete | Hủy lịch khám | DELETE /appointments/:id |

Thao tác Delete của phiếu hẹn được triển khai dưới dạng hủy nghiệp vụ để giữ lại lịch sử.

## 4.4. Tìm kiếm và lọc dữ liệu

| Phân hệ | Điều kiện | Ví dụ |
|---|---|---|
| Chuyên khoa | Từ khóa tên | /specialties?search=Nội |
| Bác sĩ | Từ khóa họ tên | /doctors?search=Tuấn |
| Bác sĩ | Mã chuyên khoa | /doctors?specialtyId=ID |
| Lịch khám | Mã bác sĩ | /schedules?doctorId=ID |
| Lịch khám | Ngày khám | /schedules?date=2027-01-15 |
| Phiếu hẹn | Trạng thái | /appointments?status=pending |

## 4.5. Chức năng thống kê

Dashboard tổng hợp các chỉ số:

- Tổng số chuyên khoa.
- Tổng số bác sĩ.
- Tổng số bệnh nhân.
- Tổng số lịch khám.
- Tổng số phiếu hẹn.
- Số phiếu chờ xác nhận.
- Số phiếu đã xác nhận.
- Số phiếu hoàn thành.
- Số phiếu đã hủy.

## 4.6. Yêu cầu phi chức năng

| Nhóm | Yêu cầu |
|---|---|
| Giao diện | Dễ sử dụng, nhãn tiếng Việt |
| Responsive | Website phù hợp các kích thước màn hình |
| Hiệu năng | Hạn chế truy vấn không cần thiết |
| Bảo mật | JWT, băm mật khẩu, phân quyền |
| Toàn vẹn dữ liệu | Không đặt vượt sức chứa ca khám |
| Khả năng bảo trì | Phân chia Controller, Model, Routes |
| Khả năng mở rộng | Có thể bổ sung chức năng và vai trò |
| Khả năng phục hồi | Hiển thị lỗi và cho phép thử lại |
| Triển khai | Backend sử dụng HTTPS |
| Tương thích | Ứng dụng chạy trên Android |

---

# 5. TỔ CHỨC DỮ LIỆU MONGODB

## 5.1. Tổng quan cơ sở dữ liệu

Dự án sử dụng MongoDB Atlas để lưu trữ dữ liệu trực tuyến và Mongoose để khai báo cấu trúc dữ liệu.

Hệ thống có 6 collection, trong đó có 5 collection nghiệp vụ ngoài collection tài khoản.

| STT | Collection | Model | Chức năng |
|---|---|---|---|
| 01 | users | User | Quản lý tài khoản |
| 02 | specialties | Specialty | Quản lý chuyên khoa |
| 03 | doctors | Doctor | Quản lý bác sĩ |
| 04 | patients | Patient | Quản lý bệnh nhân |
| 05 | schedules | Schedule | Quản lý ca khám |
| 06 | appointments | Appointment | Quản lý phiếu hẹn |

## 5.2. Collection users

Lưu thông tin tài khoản sử dụng hệ thống.

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã tài khoản |
| fullName | String | Họ tên |
| email | String | Email đăng nhập |
| Mật khẩu đã băm | String | Dữ liệu xác thực đã băm |
| role | String | admin hoặc patient |

### Quy tắc

- Email phải đúng định dạng.
- Email được chuẩn hóa trước khi tìm kiếm.
- Không cho phép đăng ký trùng email.
- Mật khẩu được băm trước khi lưu.
- Vai trò được kiểm soát bởi Backend.

## 5.3. Collection specialties

Lưu danh mục chuyên khoa của phòng khám.

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã chuyên khoa |
| name | String | Tên chuyên khoa |
| description | String | Mô tả |
| icon | String | Biểu tượng |

### Dữ liệu minh họa

```json
{
  "name": "Khoa Nội Tổng Quát",
  "description": "Khám sức khỏe tổng quát",
  "icon": "medical"
}
```

## 5.4. Collection doctors

Lưu thông tin bác sĩ trực thuộc từng chuyên khoa.

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã bác sĩ |
| fullName | String | Họ tên bác sĩ |
| specialtyId | ObjectId | Tham chiếu Specialty |
| experience | Number | Số năm kinh nghiệm |
| description | String | Thông tin giới thiệu |
| image | String | Đường dẫn hình ảnh |
| fee | Number | Chi phí khám |
| active | Boolean | Trạng thái hoạt động |

### Dữ liệu minh họa

```json
{
  "fullName": "BS. Nguyễn Minh Tuấn",
  "specialtyId": "675000000000000000000001",
  "experience": 10,
  "description": "Bác sĩ chuyên khoa nội tổng quát",
  "fee": 200000,
  "active": true
}
```

## 5.5. Collection patients

Lưu hồ sơ của bệnh nhân.

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã bệnh nhân |
| userId | ObjectId | Tham chiếu User |
| fullName | String | Họ tên bệnh nhân |
| phone | String | Số điện thoại |
| address | String | Địa chỉ |

### Dữ liệu minh họa

```json
{
  "userId": "675000000000000000000002",
  "fullName": "Nguyễn Văn An",
  "phone": "0900000000",
  "address": "Địa chỉ giả lập"
}
```

## 5.6. Collection schedules

Lưu thông tin lịch làm việc của bác sĩ.

| Trường | Kiểu dữ liệu | Ràng buộc và ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã lịch khám |
| doctorId | ObjectId | Tham chiếu Doctor, bắt buộc |
| date | String | Ngày khám |
| startTime | String | Giờ bắt đầu |
| endTime | String | Giờ kết thúc |
| capacity | Number | Tối thiểu 1, mặc định 10 |
| bookedCount | Number | Tối thiểu 0, mặc định 0 |
| active | Boolean | Mặc định true |
| createdAt | Date | Thời gian tạo |
| updatedAt | Date | Thời gian cập nhật |

### Dữ liệu minh họa

```json
{
  "doctorId": "675000000000000000000003",
  "date": "2027-01-15",
  "startTime": "08:00",
  "endTime": "09:00",
  "capacity": 10,
  "bookedCount": 0,
  "active": true
}
```

## 5.7. Collection appointments

Lưu dữ liệu phiếu hẹn của bệnh nhân.

| Trường | Kiểu dữ liệu | Ràng buộc và ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã phiếu hẹn |
| patientId | ObjectId | Tham chiếu Patient, bắt buộc |
| doctorId | ObjectId | Tham chiếu Doctor, bắt buộc |
| scheduleId | ObjectId | Tham chiếu Schedule, bắt buộc |
| queueNumber | Number | Số thứ tự từ 1 |
| reason | String | Lý do khám, bắt buộc |
| status | String | Trạng thái phiếu hẹn |
| note | String | Ghi chú |
| createdAt | Date | Thời gian tạo |
| updatedAt | Date | Thời gian cập nhật |

### Dữ liệu minh họa

```json
{
  "patientId": "675000000000000000000004",
  "doctorId": "675000000000000000000003",
  "scheduleId": "675000000000000000000005",
  "queueNumber": 1,
  "reason": "Khám sức khỏe định kỳ",
  "status": "pending",
  "note": ""
}
```

Các ObjectId trong ví dụ chỉ dùng để minh họa cấu trúc dữ liệu.

## 5.8. Sơ đồ quan hệ ERD

```mermaid
erDiagram
    USERS ||--o| PATIENTS : "có hồ sơ"
    SPECIALTIES ||--o{ DOCTORS : "quản lý"
    DOCTORS ||--o{ SCHEDULES : "có lịch"
    DOCTORS ||--o{ APPOINTMENTS : "phụ trách"
    PATIENTS ||--o{ APPOINTMENTS : "đặt"
    SCHEDULES ||--o{ APPOINTMENTS : "tiếp nhận"

    USERS {
        ObjectId _id PK
        string fullName
        string email
        string role
    }

    SPECIALTIES {
        ObjectId _id PK
        string name
        string description
        string icon
    }

    DOCTORS {
        ObjectId _id PK
        ObjectId specialtyId FK
        string fullName
        number experience
        string description
        string image
        number fee
        boolean active
    }

    PATIENTS {
        ObjectId _id PK
        ObjectId userId FK
        string fullName
        string phone
        string address
    }

    SCHEDULES {
        ObjectId _id PK
        ObjectId doctorId FK
        string date
        string startTime
        string endTime
        number capacity
        number bookedCount
        boolean active
    }

    APPOINTMENTS {
        ObjectId _id PK
        ObjectId patientId FK
        ObjectId doctorId FK
        ObjectId scheduleId FK
        number queueNumber
        string reason
        string status
        string note
        date createdAt
        date updatedAt
    }
```

## 5.9. Quan hệ giữa các collection

| Collection thứ nhất | Quan hệ | Collection thứ hai | Ý nghĩa |
|---|---|---|---|
| users | 1 – 0..1 | patients | Một tài khoản bệnh nhân có một hồ sơ |
| specialties | 1 – N | doctors | Một chuyên khoa có nhiều bác sĩ |
| doctors | 1 – N | schedules | Một bác sĩ có nhiều ca khám |
| patients | 1 – N | appointments | Một bệnh nhân có nhiều phiếu |
| doctors | 1 – N | appointments | Một bác sĩ phụ trách nhiều phiếu |
| schedules | 1 – N | appointments | Một ca có nhiều phiếu |

## 5.10. Trạng thái nghiệp vụ

| Giá trị | Ý nghĩa | Thao tác tiếp theo |
|---|---|---|
| pending | Chờ xác nhận | Xác nhận, đổi hoặc hủy |
| confirmed | Đã xác nhận | Tiếp nhận, đổi hoặc hủy |
| checked-in | Đã tiếp nhận | Hoàn thành |
| completed | Hoàn thành | Tra cứu lịch sử |
| cancelled | Đã hủy | Tra cứu lịch sử |

## 5.11. Ràng buộc và chỉ mục

### Chỉ mục lịch khám

```javascript
scheduleSchema.index(
    {
        doctorId: 1,
        date: 1,
        startTime: 1
    },
    {
        unique: true
    }
);
```

Chỉ mục ngăn việc tạo hai ca có cùng bác sĩ, ngày và giờ bắt đầu.

### Chỉ mục số thứ tự

```javascript
appointmentSchema.index(
    {
        scheduleId: 1,
        queueNumber: 1
    },
    {
        unique: true
    }
);
```

Chỉ mục đảm bảo số thứ tự không bị trùng trong cùng một ca khám.

### Ràng buộc khi xóa dữ liệu

- Không xóa chuyên khoa đang có bác sĩ.
- Không xóa bác sĩ đang có lịch khám.
- Không xóa lịch khám đang được phiếu hẹn tham chiếu.
- Phiếu hẹn được hủy bằng cách cập nhật trạng thái.

## 5.12. Xử lý dữ liệu đồng thời

### 5.13. Quy tắc Validation chi tiết cho các Collection

Các quy tắc dưới đây là đặc tả dữ liệu cần được hiện thực bằng Mongoose Schema, middleware hoặc Controller. Chỉ đánh dấu là đã triển khai khi kiểm tra được trong mã nguồn.

| Collection | Trường | Validation đề xuất |
|---|---|---|
| users | fullName | Bắt buộc, chuỗi đã trim, độ dài hợp lý |
| users | email | Bắt buộc, chuẩn email, trim, lowercase, unique |
| users | password | Bắt buộc khi đăng ký; lưu passwordHash đã bcrypt, không lưu mật khẩu thô |
| users | role | Enum `admin`, `patient`; mặc định patient; không cho Client tự gán admin |
| users | phone | Chuỗi số điện thoại hợp lệ theo quy ước dự án; có thể tùy chọn |
| specialties | name | Bắt buộc, trim, không rỗng; unique nếu nghiệp vụ yêu cầu |
| specialties | description | Chuỗi, giới hạn độ dài |
| doctors | fullName | Bắt buộc, trim, không rỗng |
| doctors | specialtyId | ObjectId hợp lệ, tham chiếu Specialty đang tồn tại |
| doctors | experience | Số nguyên không âm |
| doctors | fee | Số hữu hạn, không âm |
| doctors | isActive | Boolean; mặc định theo chính sách khởi tạo |
| patients | userId | ObjectId hợp lệ, tham chiếu User; unique nếu quan hệ 1–1 |
| patients | fullName | Bắt buộc, trim, không rỗng |
| patients | phone | Kiểm tra định dạng nếu được cung cấp |
| schedules | doctorId | ObjectId hợp lệ, tham chiếu Doctor tồn tại và đang hoạt động |
| schedules | date | Ngày hợp lệ; không cho tạo lịch trong quá khứ nếu nghiệp vụ cấm |
| schedules | startTime/endTime | Đúng định dạng giờ; startTime phải nhỏ hơn endTime |
| schedules | capacity | Số nguyên dương |
| schedules | bookedCount | Số nguyên, từ 0 đến capacity |
| appointments | patientId | ObjectId lấy từ danh tính đã xác thực, không tin Client |
| appointments | scheduleId | ObjectId hợp lệ, tham chiếu Schedule tồn tại |
| appointments | reason | Bắt buộc, trim, không rỗng, giới hạn độ dài |
| appointments | status | Enum trạng thái hợp lệ; chuyển trạng thái theo sơ đồ nghiệp vụ |
| appointments | queueNumber | Số nguyên dương, duy nhất trong phạm vi ca khám nếu có cấp số |

### 5.14. Validation và xử lý lỗi dữ liệu

1. Kiểm tra trường bắt buộc trước khi ghi dữ liệu.
2. Chuẩn hóa chuỗi bằng trim và email bằng lowercase.
3. Kiểm tra ObjectId trước khi gọi truy vấn Mongoose.
4. Kiểm tra tham chiếu trước khi tạo/sửa dữ liệu liên quan.
5. Không cho `bookedCount` âm hoặc lớn hơn `capacity`.
6. Không cho phép cập nhật trạng thái ngoài luồng nghiệp vụ.
7. Bắt lỗi trùng unique index và chuyển thành HTTP 409 phù hợp.
8. Không trả stack trace, mật khẩu hash, JWT secret hoặc thông tin kết nối cho Client.

**Lưu ý:** nếu Schema thực tế dùng tên trường khác (ví dụ `password` thay vì `passwordHash`, `status` khác enum), cần điều chỉnh bảng này theo mã nguồn để tránh tài liệu và chương trình không khớp.

Backend sử dụng MongoDB Transaction cho các nghiệp vụ đặt, đổi và hủy lịch.

### Khi đặt lịch

- Kiểm tra bệnh nhân đã đặt ca hay chưa.
- Kiểm tra sức chứa.
- Tăng bookedCount khi còn chỗ.
- Xác định số thứ tự tiếp theo.
- Tạo phiếu hẹn.
- Hoàn tất giao dịch khi các thao tác thành công.

### Khi đổi lịch

- Giữ chỗ ở ca mới.
- Giảm số lượt ở ca cũ.
- Cập nhật phiếu hẹn.
- Đưa trạng thái về pending.

### Khi hủy lịch

- Cập nhật trạng thái cancelled.
- Giảm bookedCount của ca tương ứng.

Nếu xảy ra lỗi trong giao dịch, các thay đổi thuộc giao dịch được hoàn tác.

---

# 6. THIẾT KẾ REST API VÀ API CONTRACT

## 6.1. Quy ước chung

### Production Base URL

```text
https://finalexam-gkag.onrender.com/api
```

### Local Base URL

```text
http://localhost:3000/api
```

### Định dạng dữ liệu

```http
Content-Type: application/json
Accept: application/json
```

### Xác thực

```http
Authorization: Bearer <JWT_TOKEN>
```

### Các phương thức HTTP

| Method | Mục đích |
|---|---|
| GET | Truy vấn dữ liệu |
| POST | Tạo dữ liệu hoặc thực hiện đăng nhập |
| PUT | Cập nhật dữ liệu |
| PATCH | Cập nhật trạng thái |
| DELETE | Xóa hoặc hủy nghiệp vụ |

## 6.2. Danh sách API Contract

Tất cả endpoint trong bảng sử dụng tiền tố `/api`.

### A. Xác thực và hồ sơ

| STT | Method | Endpoint | Đầu vào | Đầu ra thành công | Quyền |
|---|---|---|---|---|---|
| 01 | POST | /auth/register | fullName, email, password, phone | 201, kết quả đăng ký | Công khai |
| 02 | POST | /auth/login | email, password | 200, token và user | Công khai |
| 03 | GET | /profile | JWT | 200, hồ sơ | Đã đăng nhập |
| 04 | PUT | /profile | fullName, phone, address | 200, thông báo | Đã đăng nhập |

### B. Chuyên khoa

| STT | Method | Endpoint | Đầu vào | Đầu ra thành công | Quyền |
|---|---|---|---|---|---|
| 05 | GET | /specialties | search tùy chọn | 200, danh sách | Đã đăng nhập |
| 06 | GET | /specialties/:id | id | 200, chuyên khoa | Đã đăng nhập |
| 07 | POST | /specialties | name, description, icon | 201, item | Admin |
| 08 | PUT | /specialties/:id | id và dữ liệu sửa | 200, item | Admin |
| 09 | DELETE | /specialties/:id | id | 200, thông báo | Admin |

### C. Bác sĩ

| STT | Method | Endpoint | Đầu vào | Đầu ra thành công | Quyền |
|---|---|---|---|---|---|
| 10 | GET | /doctors | search, specialtyId | 200, danh sách | Đã đăng nhập |
| 11 | GET | /doctors/:id | id | 200, bác sĩ | Đã đăng nhập |
| 12 | POST | /doctors | fullName, specialtyId, experience, fee và thông tin khác | 201, item | Admin |
| 13 | PUT | /doctors/:id | id và dữ liệu sửa | 200, item | Admin |
| 14 | DELETE | /doctors/:id | id | 200, thông báo | Admin |

### D. Lịch khám

| STT | Method | Endpoint | Đầu vào | Đầu ra thành công | Quyền |
|---|---|---|---|---|---|
| 15 | GET | /schedules | doctorId, date | 200, danh sách | Đã đăng nhập |
| 16 | GET | /schedules/:id | id | 200, lịch khám | Đã đăng nhập |
| 17 | POST | /schedules | doctorId, date, startTime, endTime, capacity | 201, item | Admin |
| 18 | PUT | /schedules/:id | id và dữ liệu sửa | 200, item | Admin |
| 19 | DELETE | /schedules/:id | id | 200, thông báo | Admin |

### E. Bệnh nhân

| STT | Method | Endpoint | Đầu vào | Đầu ra thành công | Quyền |
|---|---|---|---|---|---|
| 20 | GET | /patients | JWT | 200, danh sách bệnh nhân | Admin |

### F. Phiếu hẹn

| STT | Method | Endpoint | Đầu vào | Đầu ra thành công | Quyền |
|---|---|---|---|---|---|
| 21 | GET | /appointments | status tùy chọn | 200, danh sách | Admin hoặc chủ phiếu |
| 22 | GET | /appointments/:id | id | 200, phiếu hẹn | Admin hoặc chủ phiếu |
| 23 | POST | /appointments | scheduleId, reason | 201, appointment | Bệnh nhân |
| 24 | PUT | /appointments/:id | id, scheduleId, reason tùy chọn | 200, thông báo | Admin hoặc chủ phiếu |
| 25 | DELETE | /appointments/:id | id | 200, thông báo | Admin hoặc chủ phiếu |
| 26 | PATCH | /appointments/:id/status | id, status | 200, item | Admin |

### G. Dashboard

| STT | Method | Endpoint | Đầu vào | Đầu ra thành công | Quyền |
|---|---|---|---|---|---|
| 27 | GET | /dashboard | JWT | 200, số liệu thống kê | Admin |

**Tổng cộng 27 cặp phương thức và đường dẫn API.**

## 6.3. Chi tiết Request và Response

Các nội dung JSON dưới đây là dữ liệu minh họa theo cấu trúc API.

### API đăng ký tài khoản

```http
POST /api/auth/register
```

Request Body:

```json
{
  "fullName": "Nguyễn Văn An",
  "email": "benhnhanmau@example.com",
  "password": "{{patient_password}}",
  "phone": "0900000000"
}
```

Kết quả mong đợi:

- HTTP 201 khi tạo tài khoản thành công.
- HTTP 400 khi dữ liệu không hợp lệ.
- HTTP 409 khi email đã tồn tại.

### API đăng nhập

```http
POST /api/auth/login
```

Request Body:

```json
{
  "email": "{{patient_email}}",
  "password": "{{patient_password}}"
}
```

Response minh họa:

```json
{
  "message": "Đăng nhập thành công",
  "token": "<JWT_TOKEN>",
  "user": {
    "id": "675000000000000000000002",
    "fullName": "Nguyễn Văn An",
    "email": "benhnhanmau@example.com",
    "role": "patient"
  }
}
```

### API thêm chuyên khoa

```http
POST /api/specialties
```

Request Body:

```json
{
  "name": "Khoa Nội Tổng Quát",
  "description": "Khám sức khỏe tổng quát",
  "icon": "medical"
}
```

Response minh họa:

```json
{
  "message": "Thêm thành công",
  "item": {
    "_id": "675000000000000000000001",
    "name": "Khoa Nội Tổng Quát",
    "description": "Khám sức khỏe tổng quát",
    "icon": "medical"
  }
}
```

### API thêm bác sĩ

```http
POST /api/doctors
```

Request Body:

```json
{
  "fullName": "BS. Nguyễn Minh Tuấn",
  "specialtyId": "{{specialty_id}}",
  "experience": 10,
  "description": "Bác sĩ chuyên khoa nội tổng quát",
  "fee": 200000,
  "active": true
}
```

### API tạo lịch khám

```http
POST /api/schedules
```

Request Body:

```json
{
  "doctorId": "{{doctor_id}}",
  "date": "{{exam_date}}",
  "startTime": "08:00",
  "endTime": "09:00",
  "capacity": 10,
  "active": true
}
```

### API đặt lịch khám

```http
POST /api/appointments
```

Request Body:

```json
{
  "scheduleId": "{{schedule_id}}",
  "reason": "Khám sức khỏe định kỳ"
}
```

Response minh họa:

```json
{
  "message": "Đặt lịch khám thành công",
  "appointment": {
    "_id": "675000000000000000000006",
    "patientId": "675000000000000000000004",
    "doctorId": "675000000000000000000003",
    "scheduleId": "675000000000000000000005",
    "queueNumber": 1,
    "reason": "Khám sức khỏe định kỳ",
    "status": "pending"
  }
}
```

### API đổi lịch khám

```http
PUT /api/appointments/{{appointment_id}}
```

Request Body:

```json
{
  "scheduleId": "{{new_schedule_id}}",
  "reason": "Thay đổi thời gian khám"
}
```

Response minh họa:

```json
{
  "message": "Đổi lịch thành công"
}
```

### API hủy lịch khám

```http
DELETE /api/appointments/{{appointment_id}}
```

Response minh họa:

```json
{
  "message": "Hủy lịch thành công"
}
```

### API xác nhận phiếu hẹn

```http
PATCH /api/appointments/{{appointment_id}}/status
```

Request Body:

```json
{
  "status": "confirmed"
}
```

### API tiếp nhận bệnh nhân

```http
PATCH /api/appointments/{{appointment_id}}/status
```

Request Body:

```json
{
  "status": "checked-in"
}
```

### API hoàn thành khám

```http
PATCH /api/appointments/{{appointment_id}}/status
```

Request Body:

```json
{
  "status": "completed"
}
```

### API cập nhật hồ sơ cá nhân

```http
PUT /api/profile
```

Request Body:

```json
{
  "fullName": "Nguyễn Văn An",
  "phone": "0900000000",
  "address": "Địa chỉ giả lập"
}
```

### API thống kê

```http
GET /api/dashboard
```

Response minh họa:

```json
{
  "specialties": 5,
  "doctors": 10,
  "patients": 20,
  "schedules": 15,
  "appointments": 30,
  "pending": 5,
  "confirmed": 8,
  "completed": 15,
  "cancelled": 2
}
```

## 6.4. Mã trạng thái HTTP

| HTTP Status | Ý nghĩa | Tình huống |
|---|---|---|
| 200 OK | Thành công | Truy vấn, cập nhật, hủy |
| 201 Created | Tạo mới thành công | Đăng ký, đặt lịch |
| 400 Bad Request | Dữ liệu không hợp lệ | Thiếu trường, lịch đã qua |
| 401 Unauthorized | Chưa xác thực | Thiếu token hoặc token không hợp lệ |
| 403 Forbidden | Không đủ quyền | Bệnh nhân truy cập Dashboard |
| 404 Not Found | Không tìm thấy | Phiếu không tồn tại hoặc ngoài phạm vi truy cập |
| 409 Conflict | Xung đột dữ liệu | Trùng lịch, ca đầy |
| 429 Too Many Requests | Vượt giới hạn | Gửi quá nhiều yêu cầu xác thực |
| 500 Internal Server Error | Lỗi máy chủ | Lỗi hệ thống ngoài dự kiến |

## 6.5. Xử lý lỗi

Ví dụ khi người dùng chưa đăng nhập:

```json
{
  "message": "Bạn chưa đăng nhập"
}
```

Ví dụ khi bệnh nhân truy cập chức năng quản trị:

```json
{
  "message": "Bạn không có quyền truy cập"
}
```

Ví dụ khi lịch khám không còn chỗ:

```json
{
  "message": "Lịch khám không tồn tại hoặc đã đầy"
}
```

Ví dụ khi đặt trùng lịch:

```json
{
  "message": "Bạn đã đặt lịch này"
}
```

## 6.6. Postman Collection

### Tệp kiểm thử

- [PHUC-CLINIC.postman_collection.json](./PHUC-CLINIC.postman_collection.json)
- [PHUC-CLINIC.postman_environment.json](./PHUC-CLINIC.postman_environment.json)
- [KIEM-THU-29.md](./KIEM-THU-29.md)

### Danh sách biến môi trường

| Biến | Chức năng |
|---|---|
| base_url | Địa chỉ Backend |
| admin_email | Email quản trị |
| admin_password | Mật khẩu quản trị |
| patient_email | Email bệnh nhân |
| patient_password | Mật khẩu bệnh nhân |
| admin_token | Token quản trị |
| patient_token | Token bệnh nhân |
| specialty_id | Mã chuyên khoa |
| doctor_id | Mã bác sĩ |
| schedule_id | Mã ca khám |
| new_schedule_id | Mã ca thay thế |
| appointment_id | Mã phiếu hẹn |
| exam_date | Ngày khám |

### Trình tự chạy kiểm thử

| Giai đoạn | Thứ tự yêu cầu Postman |
|---|---|
| Đăng nhập quản trị | 17 |
| Chuẩn bị chuyên khoa và bác sĩ | 15 → 16 |
| Tạo hai ca khám | 23 → 24 |
| Đăng ký và đăng nhập bệnh nhân | 02 → 01 |
| Kiểm tra dữ liệu | 03 đến 09 |
| Đặt và đổi lịch | 10 → 11 → 12 → 11 |
| Xác nhận và tiếp nhận | 14 → 18 → 19 |
| Xem lịch sử hoàn thành | 20 |
| Đặt phiếu mới và hủy | 10 → 13 → 22 |
| Kiểm tra phân quyền | 21 |

Nếu tài khoản bệnh nhân đã tồn tại thì bỏ qua yêu cầu đăng ký.

Các yêu cầu phụ thuộc vào token, ID và trạng thái dữ liệu nên cần chạy theo từng luồng nghiệp vụ.

### Bảng đối chiếu API Contract với Postman Collection

API Contract hiện mô tả 27 endpoint. Tệp Postman được mô tả có 24 request. Hai số liệu này không đồng nghĩa với 24/27 API đã chạy thành công: số request chỉ thể hiện số mục được khai báo trong Collection, còn kết quả thực thi phải đọc từ lịch sử chạy hoặc báo cáo kiểm thử.

| Nhóm API | API Contract | Số endpoint | Đối chiếu request Postman |
|---|---|---:|---|
| Xác thực và hồ sơ | 01–04 | 4 | Cần đối chiếu tên request thực tế |
| Chuyên khoa | 05–09 | 5 | Cần đối chiếu tên request thực tế |
| Bác sĩ | 10–14 | 5 | Cần đối chiếu tên request thực tế |
| Lịch khám | 15–19 | 5 | Cần đối chiếu tên request thực tế |
| Bệnh nhân | 20 | 1 | Cần đối chiếu tên request thực tế |
| Phiếu hẹn | 21–26 | 6 | Cần đối chiếu tên request thực tế |
| Dashboard | 27 | 1 | Cần đối chiếu tên request thực tế |
| **Tổng** | **01–27** | **27** | **24 request được khai báo theo tài liệu hiện tại** |

**Chênh lệch cần xử lý:** 27 endpoint − 24 request = 3 endpoint chưa được chứng minh có request riêng trong Collection. Không tự kết luận tên 3 endpoint còn thiếu nếu chưa mở tệp `PHUC-CLINIC.postman_collection.json` và đối chiếu method + URL. Có thể một request kiểm thử bao gồm nhiều assertion, nhưng không thể thay thế request cho một endpoint chưa được gọi.

| Chỉ tiêu | Số lượng | Cách xác nhận |
|---|---:|---|
| Endpoint được thiết kế | 27 | Danh sách API Contract mục 6.2 |
| Request được ghi nhận trong Collection | 24 | Mở JSON Collection, đếm item thực tế |
| Endpoint chưa có request riêng | Tối đa 3 theo phép đối chiếu sơ bộ | So sánh method + URL, không chỉ so tên |
| Endpoint đã chạy thành công | Chưa xác định | Postman Runner / Test Results / ảnh log |

Để hoàn tất, lập danh sách từng request theo định dạng `METHOD + URL`, đánh dấu `Có request / Chưa có request / Đã chạy PASS / Đã chạy FAIL`. Chỉ điền số endpoint PASS sau khi chạy Collection trên Backend đang hoạt động.

---

# 7. THIẾT KẾ GIAO DIỆN VÀ ĐIỀU HƯỚNG

## 7.1. Nguyên tắc thiết kế

- Sử dụng tiếng Việt cho giao diện người dùng.
- Bố trí chức năng theo từng nhóm.
- Ưu tiên khả năng đọc và thao tác.
- Sử dụng màu sắc phù hợp lĩnh vực phòng khám.
- Phân biệt các trạng thái bằng nhãn và màu sắc.
- Hiển thị thông báo khi thao tác thành công hoặc thất bại.
- Có xác nhận trước thao tác hủy hoặc xóa dữ liệu.
- Hỗ trợ giao diện trên thiết bị di động.

## 7.2. Thiết kế Website

### WEB01 – Trang đăng nhập

Thành phần:

- Logo phòng khám.
- Tên hệ thống.
- Ô nhập email.
- Ô nhập mật khẩu.
- Nút đăng nhập.
- Khu vực thông báo lỗi.

### WEB02 – Dashboard

Thành phần:

- Thanh điều hướng.
- Thông tin tài khoản.
- Thẻ thống kê chuyên khoa.
- Thẻ thống kê bác sĩ.
- Thẻ thống kê bệnh nhân.
- Thẻ thống kê lịch khám.
- Số liệu trạng thái phiếu hẹn.

### WEB03 – Trang quản lý chuyên khoa

Thành phần:

- Danh sách chuyên khoa.
- Biểu mẫu thêm và sửa.
- Tên chuyên khoa.
- Mô tả.
- Chức năng xóa.

### WEB04 – Trang quản lý bác sĩ

Thành phần:

- Danh sách bác sĩ.
- Họ tên bác sĩ.
- Chuyên khoa.
- Kinh nghiệm.
- Chi phí khám.
- Trạng thái hoạt động.
- Chức năng thêm, sửa và xóa.

### WEB05 – Trang quản lý bệnh nhân

Thành phần:

- Danh sách bệnh nhân.
- Thông tin liên hệ.
- Họ tên.
- Địa chỉ.
- Email tài khoản liên kết.

### WEB06 – Trang quản lý lịch khám

Thành phần:

- Lựa chọn bác sĩ.
- Ngày khám.
- Giờ bắt đầu.
- Giờ kết thúc.
- Sức chứa.
- Số lượt đã đặt.
- Trạng thái hoạt động.

### WEB07 – Trang quản lý phiếu hẹn

Thành phần:

- Mã phiếu hẹn.
- Bệnh nhân.
- Bác sĩ.
- Thời gian khám.
- Lý do khám.
- Số thứ tự.
- Trạng thái.
- Các nút xử lý nghiệp vụ.

### WEB08 – Trang hồ sơ cá nhân

Thành phần:

- Thông tin tài khoản.
- Họ tên.
- Thông tin liên hệ.
- Chức năng cập nhật hồ sơ.

## 7.3. Sơ đồ điều hướng Website

```mermaid
flowchart TD
    A[Đăng nhập] --> B[Dashboard]
    B --> C[Quản lý danh mục]
    B --> D[Quản lý khám bệnh]
    B --> E[Hồ sơ cá nhân]

    C --> F[Chuyên khoa]
    C --> G[Bác sĩ]
    C --> H[Bệnh nhân]

    D --> I[Lịch khám]
    D --> J[Phiếu hẹn]

    J --> K[Xác nhận]
    K --> L[Tiếp nhận]
    L --> M[Hoàn thành]

    E --> N[Đăng xuất]
    N --> A
```

## 7.4. Danh sách màn hình Android

| STT | Tệp màn hình | Chức năng |
|---|---|---|
| 01 | LoginScreen.js | Đăng nhập |
| 02 | RegisterScreen.js | Đăng ký |
| 03 | HomeScreen.js | Trang chủ |
| 04 | DoctorsScreen.js | Danh sách bác sĩ |
| 05 | DoctorDetailScreen.js | Chi tiết bác sĩ |
| 06 | BookingScreen.js | Đặt lịch khám |
| 07 | AppointmentsScreen.js | Quản lý phiếu hẹn |
| 08 | ProfileScreen.js | Hồ sơ cá nhân |

## 7.5. Phác thảo màn hình Android

### 7.5.1. Wireframe Website quản trị (minh họa bố cục)

Wireframe sau mô tả vị trí và nhóm thành phần, không thay thế ảnh chụp giao diện đã triển khai. Nội dung phải được đối chiếu với Website thực tế trước khi nghiệm thu.

```text
┌──────────────────────────────────────────────────────────────────────┐
│ PHÚC CLINIC       Dashboard     Chuyên khoa   Bác sĩ   Lịch khám   Admin│
├───────────────┬──────────────────────────────────────────────────────┤
│ MENU          │ TỔNG QUAN PHÒNG KHÁM                                 │
│               │ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│ Dashboard     │ │ Chuyên   │ │ Bác sĩ   │ │ Bệnh     │ │ Phiếu    │ │
│ Chuyên khoa   │ │ khoa     │ │          │ │ nhân     │ │ hẹn      │ │
│ Bác sĩ        │ │    06    │ │    12    │ │   120    │ │    35    │ │
│ Bệnh nhân     │ └──────────┘ └──────────┘ └──────────┘ └──────────┘ │
│ Lịch khám     │                                                      │
│ Phiếu hẹn     │ DANH SÁCH LỊCH HẸN                                  │
│ Hồ sơ         │ ┌────────┬──────────┬──────────┬──────────┬────────┐ │
│ Đăng xuất     │ │ Mã hẹn │ Bệnh nhân│ Bác sĩ   │ Ngày giờ │ Trạng  │ │
│               │ ├────────┼──────────┼──────────┼──────────┼────────┤ │
│               │ │ ...    │ ...      │ ...      │ ...      │ ...    │ │
│               │ └────────┴──────────┴──────────┴──────────┴────────┘ │
└───────────────┴──────────────────────────────────────────────────────┘
```

### 7.5.2. Wireframe quản lý bác sĩ, lịch khám và phiếu hẹn

```text
┌──────────────────────── QUẢN LÝ BÁC SĨ ──────────────────────────────┐
│ [Tìm theo tên] [Lọc chuyên khoa ▼]                 [+ Thêm bác sĩ]   │
│ ┌──────────┬────────────┬─────────────┬──────────┬───────────────┐  │
│ │ Họ tên   │ Chuyên khoa│ Kinh nghiệm │ Chi phí  │ Thao tác      │  │
│ ├──────────┼────────────┼─────────────┼──────────┼───────────────┤  │
│ │ ...      │ ...        │ ...         │ ...      │ [Sửa] [Xóa]   │  │
│ └──────────┴────────────┴─────────────┴──────────┴───────────────┘  │
└─────────────────────────────────────────────────────────────────────┘

┌──────────────────────── QUẢN LÝ LỊCH KHÁM ──────────────────────────┐
│ [Bác sĩ ▼] [Ngày khám] [Giờ bắt đầu] [Giờ kết thúc] [Sức chứa]     │
│ [Tạo lịch]  Danh sách ca: bác sĩ | ngày | giờ | đã đặt/tối đa | trạng│
└─────────────────────────────────────────────────────────────────────┘

┌──────────────────────── QUẢN LÝ PHIẾU HẸN ──────────────────────────┐
│ [Tìm mã phiếu] [Lọc trạng thái ▼] [Từ ngày] [Đến ngày]             │
│ Mã phiếu | Bệnh nhân | Bác sĩ | Thời gian | Số thứ tự | Trạng thái │
│ Hành động phù hợp: [Xác nhận] [Tiếp nhận] [Hoàn thành] [Hủy]       │
└─────────────────────────────────────────────────────────────────────┘
```

### 7.5.3. Wireframe Android

```text
┌──────────────────────┐  ┌──────────────────────┐
│     PHÚC CLINIC      │  │ Xin chào, bệnh nhân  │
│                      │  │ Tìm bác sĩ/chuyên khoa│
│ Email                │  │ ┌──────────────────┐ │
│ [________________]   │  │ │ Chuyên khoa      │ │
│ Mật khẩu             │  │ └──────────────────┘ │
│ [________________]   │  │ Bác sĩ nổi bật       │
│ [      ĐĂNG NHẬP ]   │  │ ┌──────────────────┐ │
│ Chưa có tài khoản?   │  │ │ Ảnh  Tên bác sĩ  │ │
│ [Đăng ký]            │  │ │      [Chi tiết]  │ │
└──────────────────────┘  │ └──────────────────┘ │
                          │ Trang chủ Bác sĩ Hẹn │
                          └──────────────────────┘

┌──────────────────────┐  ┌──────────────────────┐
│ CHI TIẾT BÁC SĨ      │  │ ĐẶT LỊCH KHÁM        │
│ [Ảnh bác sĩ]         │  │ Bác sĩ: ...          │
│ Họ tên: ...          │  │ Ngày khám: [____]    │
│ Chuyên khoa: ...     │  │ Ca khám: [Chọn ▼]    │
│ Kinh nghiệm: ...     │  │ Lý do:               │
│ Chi phí: ...         │  │ [________________]   │
│ [♡ Yêu thích]        │  │ [XÁC NHẬN ĐẶT LỊCH]  │
│ [ĐẶT LỊCH]           │  └──────────────────────┘
└──────────────────────┘

┌──────────────────────┐  ┌──────────────────────┐
│ PHIẾU HẸN CỦA TÔI    │  │ CHI TIẾT PHIẾU HẸN   │
│ Bác sĩ ...           │  │ Mã phiếu: ...        │
│ Ngày giờ ...         │  │ Bác sĩ: ...          │
│ Số thứ tự ...        │  │ Ngày giờ: ...        │
│ Trạng thái ...       │  │ Số thứ tự: ...       │
│ [Chi tiết] [Hủy]     │  │ Trạng thái: ...      │
│ Trang chủ Hẹn Hồ sơ  │  │ [Đổi lịch] [Hủy]     │
└──────────────────────┘  └──────────────────────┘
```

**Chú thích:** Wireframe là đặc tả bố cục đề xuất. Ảnh minh chứng giao diện thật vẫn phải chụp từ Website và thiết bị Android đang chạy.

### Màn hình đăng nhập

| Vị trí | Thành phần |
|---|---|
| Phía trên | Logo và tên PHÚC CLINIC |
| Trung tâm | Email, mật khẩu |
| Phía dưới | Nút đăng nhập và đăng ký |
| Thông báo | Lỗi xác thực hoặc trạng thái xử lý |

### Màn hình trang chủ

| Vị trí | Thành phần |
|---|---|
| Header | Thông tin người dùng |
| Nội dung chính | Các chức năng khám bệnh |
| Khu vực danh mục | Chuyên khoa và bác sĩ |
| Điều hướng | Trang chủ, phiếu hẹn, hồ sơ |

### Màn hình chi tiết bác sĩ

- Hình ảnh hoặc biểu tượng bác sĩ.
- Họ tên.
- Chuyên khoa.
- Kinh nghiệm.
- Chi phí khám.
- Thông tin giới thiệu.
- Nút đặt lịch.

### Màn hình đặt lịch

- Thông tin bác sĩ.
- Danh sách ca khám.
- Ngày và giờ khám.
- Ô nhập lý do.
- Nút xác nhận đặt lịch.

### Màn hình phiếu hẹn

- Danh sách phiếu hẹn cá nhân.
- Thông tin bác sĩ.
- Ngày giờ khám.
- Số thứ tự.
- Trạng thái phiếu hẹn.
- Thao tác hủy lịch.
- Thiết kế bổ sung thao tác đổi lịch và bộ lọc lịch sử.

### Màn hình hồ sơ

- Họ tên.
- Email.
- Số điện thoại.
- Địa chỉ.
- Cập nhật thông tin.
- Đăng xuất.

## 7.6. Sơ đồ điều hướng Android

```mermaid
flowchart TD
    A[Khởi động ứng dụng] --> B{Đã đăng nhập?}
    B -->|Chưa| C[Đăng nhập]
    C --> D[Đăng ký]
    D --> C
    C --> E[Trang chủ]
    B -->|Có| E

    E --> F[Danh sách bác sĩ]
    F --> G[Chi tiết bác sĩ]
    G --> H[Đặt lịch]

    H --> I[Phiếu hẹn]
    E --> I

    I --> J[Theo dõi trạng thái]
    I --> K[Đổi hoặc hủy lịch]
    I --> L[Lịch sử]

    E --> M[Hồ sơ cá nhân]
    M --> N[Đăng xuất]
    N --> C
```

## 7.7. Component, Props, State và Hooks

| Thành phần | Mục đích sử dụng |
|---|---|
| Component | Chia nhỏ giao diện theo chức năng |
| Props | Truyền dữ liệu và sự kiện giữa component |
| State | Lưu dữ liệu thay đổi trên màn hình |
| useState | Quản lý dữ liệu biểu mẫu, danh sách và trạng thái tải |
| useCallback | Ghi nhớ hàm xử lý |
| useFocusEffect | Tải lại dữ liệu khi quay lại màn hình |
| FlatList | Hiển thị danh sách phiếu hẹn |
| Alert | Thông báo và xác nhận hành động |
| RefreshControl | Kéo xuống để cập nhật dữ liệu |
| StyleSheet | Quản lý kiểu giao diện |
| React Navigation | Điều hướng giữa các màn hình |

### Ví dụ quản lý State

```javascript
const [appointments, setAppointments] = useState([]);
const [loading, setLoading] = useState(true);
const [refreshing, setRefreshing] = useState(false);
```

### Ví dụ tải lại dữ liệu khi mở màn hình

```javascript
useFocusEffect(
    useCallback(() => {
        loadAppointments();
    }, [])
);
```

## 7.8. Tính năng thiết bị

Ứng dụng sử dụng Expo SecureStore để lưu thông tin xác thực cục bộ trên thiết bị.

Ngoài lưu trữ token, tính năng thiết bị được đề xuất bổ sung là **danh sách bác sĩ yêu thích lưu cục bộ bằng AsyncStorage**. Đây là dữ liệu cá nhân trên thiết bị, không phải dữ liệu nghiệp vụ đồng bộ lên MongoDB. Chỉ được mô tả là tính năng đã hoàn thành sau khi mã nguồn mobile có cài đặt và kiểm thử thực tế.

### Tính năng đề xuất: Bác sĩ yêu thích

- Người dùng nhấn biểu tượng trái tim tại danh sách hoặc chi tiết bác sĩ để thêm/bỏ yêu thích.
- Danh sách ID bác sĩ được lưu bằng AsyncStorage theo khóa `favoriteDoctorIds`.
- Khi mở lại ứng dụng, màn hình đọc danh sách ID và hiển thị trạng thái yêu thích.
- Khi bác sĩ không còn tồn tại hoặc không hoạt động, giao diện xử lý mục dữ liệu không còn hợp lệ.
- Dữ liệu yêu thích được lưu riêng trên thiết bị; không gửi mật khẩu hoặc token vào AsyncStorage.

Ví dụ triển khai tham khảo (cần tích hợp vào component/context hiện có và cài package `@react-native-async-storage/async-storage` tương thích Expo SDK của dự án):

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'favoriteDoctorIds';

export async function getFavoriteDoctorIds() {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Không thể đọc danh sách yêu thích:', error);
    return [];
  }
}

export async function toggleFavoriteDoctor(doctorId) {
  const current = await getFavoriteDoctorIds();
  const next = current.includes(doctorId)
    ? current.filter(id => id !== doctorId)
    : [...current, doctorId];
  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  return next;
}
```

### Kịch bản kiểm thử tính năng yêu thích trên Android

| Bước | Thao tác | Kết quả mong đợi | Minh chứng cần chụp |
|---|---|---|---|
| 1 | Mở danh sách bác sĩ | Danh sách hiển thị bình thường | Ảnh danh sách bác sĩ |
| 2 | Nhấn biểu tượng yêu thích của một bác sĩ | Biểu tượng đổi trạng thái | Ảnh sau khi thêm |
| 3 | Mở màn hình yêu thích hoặc quay lại danh sách | Bác sĩ được đánh dấu/lọc đúng | Ảnh danh sách yêu thích |
| 4 | Đóng hẳn và mở lại ứng dụng | Trạng thái yêu thích vẫn còn | Ảnh sau khi khởi động lại |
| 5 | Nhấn bỏ yêu thích | Bác sĩ bị xóa khỏi danh sách | Ảnh sau khi bỏ |

**Trạng thái tài liệu:** tính năng AsyncStorage là nội dung bổ sung thiết kế. Nếu chưa tích hợp vào mã nguồn và APK, giữ trạng thái “Chưa xác nhận/Chưa triển khai”, không đánh dấu hoàn thành trong checklist. SecureStore vẫn tiếp tục đảm nhiệm lưu JWT; không thay SecureStore bằng AsyncStorage cho token.

### Mục đích

- Lưu JWT sau khi đăng nhập.
- Đọc token khi gửi yêu cầu API.
- Hạn chế việc lưu thông tin xác thực dưới dạng văn bản thông thường.
- Hỗ trợ quản lý phiên đăng nhập.

### Ví dụ đọc token

```javascript
import * as SecureStore from 'expo-secure-store';

const token = await SecureStore.getItemAsync('token');
```

### Ví dụ gửi token

```javascript
api.interceptors.request.use(async (config) => {
    const token = await SecureStore.getItemAsync('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});
```

### Kịch bản kiểm thử tính năng thiết bị

1. Đăng nhập tài khoản bệnh nhân.
2. Mở màn hình yêu cầu xác thực.
3. Kiểm tra dữ liệu được tải thành công.
4. Đóng và mở lại ứng dụng.
5. Kiểm tra việc khôi phục phiên theo thiết kế.
6. Đăng xuất.
7. Kiểm tra token không còn được sử dụng sau khi đăng xuất.

## 7.9. Xử lý trạng thái giao diện

| Trạng thái | Cách xử lý theo thiết kế |
|---|---|
| Đang tải | Hiển thị Loading |
| Dữ liệu rỗng | Hiển thị thông báo chưa có dữ liệu |
| Thành công | Thông báo và cập nhật giao diện |
| Sai thông tin | Hiển thị lỗi xác thực |
| Mất mạng | Thông báo lỗi kết nối và cho phép thử lại |
| Token hết hạn | Yêu cầu đăng nhập lại |
| Ca khám đã đầy | Thông báo và yêu cầu chọn ca khác |
| Hủy phiếu | Hiển thị hộp thoại xác nhận |
| Làm mới dữ liệu | Kéo xuống để tải lại danh sách |

## 7.10. Hình ảnh minh chứng giao diện

Toàn bộ hình ảnh được lưu và trình bày trong README.md.

| Nhóm hình ảnh | Số lượng |
|---|---:|
| Cấu hình môi trường | 1 |
| Postman API | 17 |
| Website quản trị | 8 |
| Ứng dụng Android | 8 |
| Tổng cộng | **34** |

[Xem toàn bộ hình ảnh minh chứng](./README.md)

---

# 8. XÂY DỰNG KIẾN TRÚC HỆ THỐNG

## 8.1. Kiến trúc tổng thể

Hệ thống được xây dựng theo mô hình Client – Server.

Website và Android cùng sử dụng Backend NodeJS, Express và cơ sở dữ liệu MongoDB Atlas.

```mermaid
flowchart TD
    A[Website Admin] --> C[REST API]
    B[Android React Native] --> C
    C --> D[Express Routes]
    D --> E[Middleware]
    E --> F[Controllers]
    F --> G[Mongoose Models]
    G --> H[(MongoDB Atlas)]
```

## 8.2. Kiến trúc MVC Backend

### Model

- Định nghĩa schema.
- Khai báo kiểu dữ liệu.
- Kiểm tra ràng buộc.
- Xử lý truy vấn MongoDB.
- Thiết lập quan hệ tham chiếu.
- Thiết lập chỉ mục.

### View

- Xây dựng giao diện bằng Pug.
- Hiển thị biểu mẫu.
- Hiển thị danh sách.
- Hiển thị Dashboard.
- Kết hợp CSS và JavaScript.

### Controller

- Tiếp nhận dữ liệu từ Routes.
- Xử lý yêu cầu.
- Kiểm tra nghiệp vụ.
- Gọi Model.
- Trả dữ liệu JSON hoặc giao diện.

### Routes

- Định nghĩa đường dẫn.
- Phân loại phương thức HTTP.
- Gắn Middleware.
- Điều hướng đến Controller.

### Middleware

- Xác thực JWT.
- Kiểm tra quyền Admin.
- Xử lý lỗi.
- Kiểm soát yêu cầu.

## 8.3. Cấu trúc mã nguồn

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
│   ├── views/
│   ├── public/
│   │   ├── main.js
│   │   └── style.css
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
├── README.md
└── DOC.md
```

## 8.4. Vai trò các tệp Backend

| Tệp | Chức năng |
|---|---|
| app.js | Khởi tạo Express và Middleware |
| seed.js | Tạo tài khoản quản trị ban đầu |
| config/db.js | Kết nối MongoDB Atlas |
| authController.js | Đăng ký, đăng nhập và hồ sơ |
| clinicController.js | CRUD và nghiệp vụ phòng khám |
| webController.js | Render giao diện Website |
| auth.js | Xác thực và phân quyền |
| errorHandler.js | Xử lý lỗi tập trung |
| apiRoutes.js | Khai báo REST API |
| webRoutes.js | Khai báo đường dẫn Website |
| main.js | Xử lý thao tác giao diện Website |
| style.css | Thiết kế giao diện Website |

Logic nghiệp vụ đặt lịch, đổi lịch và hủy lịch hiện được tổ chức trong clinicController.js.

## 8.5. Vai trò các thư mục Android

| Thư mục | Chức năng |
|---|---|
| assets | Tài nguyên ứng dụng |
| components | Component dùng chung |
| constants | Màu sắc và hằng số |
| context | Quản lý dữ liệu dùng chung |
| navigation | Quản lý điều hướng |
| screens | Các màn hình ứng dụng |
| services | Cấu hình Axios và kết nối API |

## 8.6. Luồng xử lý chi tiết một thao tác đặt lịch

```mermaid
flowchart TD
    A[BookingScreen.js] --> B[Kiểm tra ca và lý do]
    B --> C[services/api.js]
    C --> D[Đính kèm JWT]
    D --> E[POST /api/appointments]
    E --> F[apiRoutes.js]
    F --> G[middleware/auth.js]
    G --> H[clinicController.js]
    H --> I[Kiểm tra nghiệp vụ]
    I --> J[Schedule và Appointment]
    J --> K[(MongoDB Atlas)]
    K --> L[HTTP 201 và JSON]
    L --> M[Cập nhật giao diện Android]
```

### Giải thích

1. BookingScreen tiếp nhận lựa chọn của bệnh nhân.
2. Axios gửi dữ liệu đến REST API.
3. Request Interceptor đọc token từ SecureStore.
4. Express chuyển yêu cầu đến Route tương ứng.
5. Middleware kiểm tra JWT.
6. Controller lấy thông tin hồ sơ bệnh nhân.
7. Controller kiểm tra thời gian, sức chứa và lịch trùng.
8. Model cập nhật ca khám và tạo phiếu hẹn.
9. MongoDB lưu dữ liệu.
10. Backend trả JSON.
11. Android tiếp nhận kết quả và cập nhật giao diện.

## 8.7. Bảo mật hệ thống

### Băm mật khẩu

- Sử dụng bcryptjs.
- Băm mật khẩu khi tạo tài khoản.
- So sánh mật khẩu khi đăng nhập.
- Không trả mật khẩu trong dữ liệu đăng nhập.

### Xác thực JWT

- Token được tạo sau khi đăng nhập thành công.
- Thời hạn token trong Backend là một ngày.
- Middleware xác minh token.
- Backend truy vấn lại tài khoản để xác định người sử dụng.

### Phân quyền

- Kiểm tra quyền quản trị tại máy chủ.
- Kiểm tra phạm vi dữ liệu bệnh nhân.
- Từ chối truy cập khi không đủ quyền.
- Không dựa vào việc ẩn nút trên giao diện để quyết định quyền truy cập.

### Bảo vệ API

- Sử dụng Helmet.
- Giới hạn yêu cầu tại nhóm API xác thực.
- Giới hạn kích thước dữ liệu JSON.
- Kiểm tra dữ liệu đầu vào.
- Xử lý lỗi tập trung.
- Sử dụng HTTPS khi triển khai.

### Quản lý thông tin bí mật

- Lưu thông tin kết nối bằng biến môi trường.
- Không đưa tệp .env thật lên GitHub.
- Không công khai JWT_SECRET.
- Không công khai token trong Postman Environment.
- Không sử dụng dữ liệu bệnh nhân thật để minh họa.
- Thay đổi thông tin xác thực nếu từng bị công khai.

## 8.8. Cấu hình môi trường

Tệp cấu hình mẫu cho Backend:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=
JWT_SECRET=
ADMIN_EMAIL=
ADMIN_PASSWORD=
```

| Biến | Mô tả |
|---|---|
| PORT | Cổng hoạt động |
| NODE_ENV | Môi trường thực thi |
| MONGODB_URI | Kết nối MongoDB Atlas |
| JWT_SECRET | Khóa bí mật JWT, tối thiểu 32 ký tự |
| ADMIN_EMAIL | Email quản trị viên |
| ADMIN_PASSWORD | Mật khẩu quản trị từ 12 ký tự, tối đa 72 byte |

## 8.9. Kiến trúc triển khai

```mermaid
flowchart TD
    A[GitHub FinalExam] --> B[Render Web Service]
    B --> C[NodeJS Express]
    C --> D[(MongoDB Atlas)]
    E[Trình duyệt Website] -->|HTTPS| B
    F[Android APK] -->|HTTPS REST API| B
    G[Expo EAS Build] --> F
    H[Postman] -->|HTTP Request| B
```

### Cấu hình Render

| Thành phần | Giá trị |
|---|---|
| Loại dịch vụ | Web Service |
| Runtime | Node |
| Branch | main |
| Root Directory | backend |
| Build Command | npm install |
| Start Command | npm start |
| Database | MongoDB Atlas |
| Giao thức | HTTPS |

### Cấu hình Expo

| Thành phần | Giá trị |
|---|---|
| Tài khoản | thanhphuc79 |
| Project | mobile |
| Nền tảng | Android |
| Build Profile | preview |
| Định dạng | APK |

### Địa chỉ Backend mục tiêu

```text
https://finalexam-gkag.onrender.com/api
```

Trước khi đóng gói APK cần đối chiếu địa chỉ trong mobile/services/api.js với Backend thực tế đang hoạt động.

---

# 9. KẾ HOẠCH THỰC HIỆN, KIỂM THỬ VÀ NGHIỆM THU

## 9.1. Kế hoạch thực hiện dự án

| Giai đoạn | Công việc | Sản phẩm đầu ra |
|---|---|---|
| 01. Phân tích | Xác định bài toán và người sử dụng | Tài liệu yêu cầu |
| 02. Thiết kế | Thiết kế chức năng, dữ liệu và giao diện | DOC.md, ERD, sơ đồ |
| 03. Backend | Xây dựng Express, MongoDB và MVC | Backend hoạt động |
| 04. REST API | Xây dựng API, JWT và phân quyền | Danh sách API |
| 05. Kiểm thử API | Kiểm thử bằng Postman | Collection và ảnh |
| 06. Website | Xây dựng giao diện quản trị | Website quản lý |
| 07. Android | Xây dựng màn hình, component, điều hướng | Ứng dụng Expo |
| 08. Tích hợp | Kết nối Website và Android với Backend | Dữ liệu dùng chung |
| 09. Triển khai | Deploy Render và Build APK | URL và APK |
| 10. Nghiệm thu | Kiểm thử, hoàn thiện tài liệu, video | Bộ sản phẩm nộp |

## 9.2. Kế hoạch kiểm thử chức năng

| Mã | Chức năng | Dữ liệu hoặc thao tác | Kết quả mong đợi |
|---|---|---|---|
| TC01 | Đăng ký | Email mới hợp lệ | Tạo tài khoản |
| TC02 | Đăng ký | Email đã tồn tại | HTTP 409 |
| TC03 | Đăng nhập | Đúng thông tin | Nhận JWT |
| TC04 | Đăng nhập | Sai mật khẩu | HTTP 401 |
| TC05 | Xác thực | Không gửi token | HTTP 401 |
| TC06 | Phân quyền | Patient truy cập Dashboard | HTTP 403 |
| TC07 | Chuyên khoa | Thêm dữ liệu hợp lệ | HTTP 201 |
| TC08 | Bác sĩ | Thêm bác sĩ hợp lệ | HTTP 201 |
| TC09 | Ca khám | Tạo ca còn hiệu lực | HTTP 201 |
| TC10 | Đặt lịch | Ca còn chỗ | Tạo phiếu và số thứ tự |
| TC11 | Đặt lịch | Đặt trùng ca | HTTP 409 |
| TC12 | Đặt lịch | Ca đã đầy | HTTP 409 |
| TC13 | Đặt lịch | Ca đã qua | HTTP 400 |
| TC14 | Đổi lịch | Ca mới hợp lệ | Cập nhật phiếu |
| TC15 | Hủy lịch | Phiếu đang chờ | Chuyển cancelled |
| TC16 | Xác nhận | Phiếu pending | Chuyển confirmed |
| TC17 | Tiếp nhận | Phiếu confirmed | Chuyển checked-in |
| TC18 | Hoàn thành | Phiếu checked-in | Chuyển completed |
| TC19 | Hủy phiếu | Phiếu đã hoàn thành | HTTP 409 |
| TC20 | Xem phiếu người khác | ID phiếu ngoài quyền truy cập | Backend từ chối |

## 9.3. Sáu kịch bản nghiệm thu bắt buộc

### T01 – Đăng nhập trên Website và Android

**Mục tiêu**

Kiểm tra hệ thống xác thực dùng chung và quyền truy cập trên hai nền tảng.

**Điều kiện**

Có tài khoản kiểm thử hợp lệ và Backend đang hoạt động.

**Các bước thực hiện**

1. Mở Website.
2. Đăng nhập bằng tài khoản kiểm thử.
3. Mở ứng dụng Android.
4. Thử đăng nhập bằng cùng tài khoản.
5. Kiểm tra thông tin tài khoản và chức năng được phép sử dụng.
6. Kiểm tra thêm tài khoản Admin và Patient theo đúng vai trò.

**Kết quả mong đợi**

- Hệ thống nhận diện đúng tài khoản.
- Hai nền tảng sử dụng cùng dịch vụ xác thực.
- Người dùng chỉ được truy cập chức năng đúng quyền.
- Bệnh nhân không thể truy cập dữ liệu quản trị.

**Điểm cần xác minh**

Website hiện tập trung cho Admin và Android tập trung cho Patient. Cần kiểm tra trực tiếp việc sử dụng cùng một tài khoản trên hai nền tảng theo yêu cầu nghiệm thu.

---

### T02 – Thêm dữ liệu trên Website và kiểm tra Android

**Mục tiêu**

Chứng minh dữ liệu được đồng bộ từ Website sang Android.

**Các bước thực hiện**

1. Admin đăng nhập Website.
2. Tạo chuyên khoa mới.
3. Thêm bác sĩ thuộc chuyên khoa.
4. Tạo lịch khám trong tương lai.
5. Mở ứng dụng Android.
6. Làm mới danh sách bác sĩ.
7. Mở chi tiết bác sĩ và xem lịch khám.

**Kết quả mong đợi**

Android hiển thị bác sĩ và lịch khám vừa tạo trên Website sau khi truy vấn lại.

---

### T03 – Sửa hoặc hủy dữ liệu trên Android và kiểm tra Website

**Mục tiêu**

Chứng minh dữ liệu được đồng bộ từ Android sang Website.

**Các bước thực hiện**

1. Bệnh nhân đăng nhập Android.
2. Đặt một lịch khám.
3. Admin mở danh sách phiếu hẹn trên Website.
4. Bệnh nhân thực hiện hủy phiếu trên Android.
5. Admin tải lại danh sách phiếu.
6. Kiểm tra trạng thái và số lượng chỗ của ca khám.

**Kết quả mong đợi**

- Website hiển thị phiếu đã hủy.
- Trạng thái chuyển sang cancelled.
- Số lượt đã đặt giảm tương ứng.
- Dữ liệu thống nhất giữa hai nền tảng.

---

### T04 – Gửi dữ liệu thiếu hoặc sai ID

**Mục tiêu**

Kiểm tra khả năng xác thực dữ liệu đầu vào.

**Trường hợp 1. Thiếu lý do khám**

```json
{
  "scheduleId": "{{schedule_id}}",
  "reason": ""
}
```

**Trường hợp 2. Mã lịch khám không hợp lệ**

```json
{
  "scheduleId": "abc",
  "reason": "Khám định kỳ"
}
```

**Kết quả mong đợi**

- API trả HTTP 400.
- Hiển thị thông báo dữ liệu không hợp lệ.
- Không tạo phiếu hẹn sai.
- Không thay đổi số lượng chỗ đã đặt.

---

### T05 – Truy cập dữ liệu của tài khoản khác

**Mục tiêu**

Kiểm tra quyền sở hữu dữ liệu bệnh nhân.

**Điều kiện**

Chuẩn bị hai tài khoản bệnh nhân giả lập A và B.

**Các bước thực hiện**

1. Đăng nhập tài khoản A.
2. Tạo phiếu hẹn.
3. Lưu mã phiếu của A.
4. Đăng nhập tài khoản B.
5. Sử dụng token B để yêu cầu xem phiếu của A.
6. Kiểm tra phản hồi API.

**Yêu cầu kiểm thử**

```http
GET /api/appointments/{{appointment_id}}
Authorization: Bearer {{patient_token_B}}
```

**Kết quả mong đợi**

- Backend không trả dữ liệu của A cho B.
- Với cơ chế lọc theo chủ sở hữu hiện tại, API trả HTTP 404 khi không tìm thấy phiếu trong phạm vi quyền truy cập.
- Tài khoản B không thể sửa hoặc hủy phiếu của A.

---

### T06 – Ngắt kết nối mạng trên Android

**Mục tiêu**

Đánh giá khả năng xử lý lỗi mạng của ứng dụng.

**Các bước thực hiện**

1. Mở ứng dụng Android.
2. Đăng nhập tài khoản bệnh nhân.
3. Ngắt Wi-Fi và dữ liệu di động.
4. Mở danh sách phiếu hẹn.
5. Thực hiện tải lại dữ liệu.
6. Quan sát thông báo.
7. Kết nối lại mạng.
8. Thực hiện tải lại dữ liệu.

**Kết quả mong đợi**

- Ứng dụng hiển thị thông báo lỗi kết nối.
- Ứng dụng không bị thoát bất ngờ.
- Người dùng có thể thử lại.
- Dữ liệu được tải sau khi kết nối được khôi phục.

---

## 9.4. Các kịch bản kiểm thử bổ sung

| Mã | Kịch bản | Kết quả mong đợi |
|---|---|---|
| T07 | Admin xác nhận phiếu | Android nhận trạng thái confirmed |
| T08 | Admin tiếp nhận bệnh nhân | Trạng thái checked-in |
| T09 | Admin hoàn thành khám | Trạng thái completed |
| T10 | Hai bệnh nhân đặt cùng một ca | Số thứ tự khác nhau |
| T11 | Hai yêu cầu tranh chỗ cuối | Không vượt sức chứa |
| T12 | Đổi lịch sang ca đầy | Từ chối và giữ nguyên phiếu cũ |
| T13 | Đổi sang ca hợp lệ | Cập nhật đúng ca và số thứ tự |
| T14 | Đặt lịch đã qua | Từ chối |
| T15 | Hủy lịch hai lần | Không giảm số lượng hai lần |
| T16 | Xóa chuyên khoa đang có bác sĩ | Từ chối |
| T17 | Xóa bác sĩ đang có lịch | Từ chối |
| T18 | Sử dụng token hết hạn | HTTP 401 |
| T19 | Khởi động lại ứng dụng | Kiểm tra lưu trữ phiên đăng nhập |
| T20 | Cài đặt APK Android | Mở ứng dụng và kết nối API HTTPS |

## 9.5. Bảng tổng hợp minh chứng

| Nội dung | Minh chứng | Trạng thái tài liệu |
|---|---|---|
| Website quản trị | 8 ảnh README | Đã có ảnh |
| Ứng dụng Android | 8 ảnh README | Đã có ảnh |
| Postman ban đầu | 17 ảnh README | Đã có ảnh |
| Cấu hình môi trường | 1 ảnh README | Đã có ảnh |
| Postman Collection | Tệp JSON gồm 24 yêu cầu | Đã có tệp |
| Postman Environment | Tệp JSON môi trường | Đã có tệp |
| Kiểm thử nghiệp vụ | KIEM-THU-29.md | Đã có tài liệu |
| Backend Render | URL triển khai | Đã có liên kết |
| Android APK | Expo Build | Đã có liên kết |
| Kiểm thử T01 – T06 | Kịch bản nghiệm thu | Cần xác nhận kết quả thực tế |
| Kiểm thử bản APK cuối | Thiết bị Android | Cần xác nhận |
| Video demo | Liên kết Google Drive ở mục 9.10 | Đã có liên kết; cần kiểm tra quyền xem |

Các bảng kiểm thử trình bày điều kiện và kết quả mong đợi. Kết quả đạt được xác nhận thông qua thao tác thực tế, ảnh chụp hoặc nhật ký kiểm thử tương ứng.

## 9.6. Hướng dẫn cài đặt và chạy lại dự án

### Bước 1. Tải mã nguồn

```bash
git clone https://github.com/vothanhphuc2809-dot/FinalExam.git
cd FinalExam
```

### Bước 2. Cài đặt Backend

```bash
cd backend
npm ci
```

### Bước 3. Cấu hình môi trường

Tạo tệp `.env` và điền thông tin kết nối hợp lệ theo mục 8.8.

### Bước 4. Tạo tài khoản quản trị

```bash
node seed.js
```

### Bước 5. Chạy Backend

```bash
npm start
```

### Bước 6. Cài đặt Android

Mở Terminal mới tại thư mục gốc dự án.

```bash
cd mobile
npm ci
```

### Bước 7. Khởi động Expo

```bash
npx expo start --clear
```

Trên Windows PowerShell:

```powershell
npx.cmd expo start --clear
```

### Bước 8. Build APK

```bash
npx eas-cli login
npx eas-cli whoami
npx eas-cli project:info
npx eas-cli build --platform android --profile preview
```

### Bước 9. Kiểm tra sản phẩm

- Mở Website trên trình duyệt.
- Kiểm tra đăng nhập.
- Kiểm tra API bằng Postman.
- Cài đặt APK trên thiết bị Android.
- Kiểm tra chức năng nghiệp vụ.
- Kiểm tra dữ liệu đồng bộ giữa hai nền tảng.

## 9.7. Bảng đối chiếu tiêu chí môn NodeJS

| Tiêu chí | Điểm tối đa | Nội dung đối chiếu |
|---|---:|---|
| Kiến trúc và tổ chức MVC | 1.5 | Model, View, Controller, Routes, Middleware |
| MongoDB và nghiệp vụ | 2.0 | 6 collection, CRUD, quan hệ, trạng thái |
| RESTful API | 2.5 | 27 API, JSON, HTTP Status |
| Giao diện Website | 1.5 | Dashboard và các trang quản lý |
| Bảo mật và kiểm thử | 1.5 | JWT, bcryptjs, phân quyền, Postman |
| Triển khai và tài liệu | 1.0 | Render, GitHub, README, DOC |
| **Tổng điểm tối đa** | **10.0** | |

## 9.8. Bảng đối chiếu tiêu chí môn React Native

| Tiêu chí | Điểm tối đa | Nội dung đối chiếu |
|---|---:|---|
| Giao diện và trải nghiệm | 2.0 | 8 màn hình Android |
| Component, Props, State, Hooks | 2.0 | Component dùng chung và quản lý dữ liệu |
| Điều hướng | 1.0 | React Navigation |
| Tích hợp RESTful API | 2.5 | Axios, xác thực và nghiệp vụ phiếu hẹn |
| Tính năng thiết bị | 1.5 | Lưu trữ cục bộ bằng SecureStore |
| Kiểm thử, APK và tài liệu | 1.0 | EAS Build, GitHub, hướng dẫn |
| **Tổng điểm tối đa** | **10.0** | |

Các bảng trên dùng để đối chiếu tiêu chí đánh giá, không phải điểm tự chấm.

### 9.8.1. Bảng ghi nhận kết quả thực tế sáu kịch bản nghiệm thu

Bảng này là biểu mẫu ghi nhận sau khi thực thi. Do tài liệu hiện tại chưa cung cấp log chạy thực tế cho cả sáu kịch bản, trạng thái được để **CHƯA KIỂM THỬ** thay vì tự điền PASS. Người thực hiện cần cập nhật ngày, môi trường, kết quả quan sát và mã ảnh/log sau khi chạy.

| Mã | Kịch bản | Kết quả thực tế cần ghi | Trạng thái hiện tại | Minh chứng |
|---|---|---|---|---|
| T01 | Đăng nhập Website và Android | Ghi tài khoản/role thử nghiệm, nền tảng, kết quả đăng nhập và quyền hiển thị | CHƯA KIỂM THỬ | Bổ sung ảnh Website + Android |
| T02 | Tạo dữ liệu Website, kiểm tra Android | Ghi mã chuyên khoa, bác sĩ, lịch vừa tạo và kết quả tải lại trên Android | CHƯA KIỂM THỬ | Bổ sung ảnh hai nền tảng |
| T03 | Đặt/hủy trên Android, kiểm tra Website | Ghi appointmentId, trạng thái trước/sau và bookedCount trước/sau | CHƯA KIỂM THỬ | Bổ sung ảnh hai nền tảng |
| T04 | Gửi dữ liệu thiếu/sai ID | Ghi HTTP status, response body và xác nhận dữ liệu không bị ghi sai | CHƯA KIỂM THỬ | Bổ sung Postman response |
| T05 | Truy cập phiếu của tài khoản khác | Ghi tài khoản A/B, token B, endpoint, HTTP status và dữ liệu trả về | CHƯA KIỂM THỬ | Bổ sung Postman response |
| T06 | Ngắt mạng Android | Ghi loại kết nối đã tắt, thông báo, khả năng thử lại và kết quả khi có mạng lại | CHƯA KIỂM THỬ | Bổ sung ảnh/quay màn hình |

**Quy tắc kết luận:** PASS khi kết quả thực tế đáp ứng toàn bộ kết quả mong đợi và có minh chứng; FAIL khi có ít nhất một tiêu chí không đạt; BLOCKED khi không thể chạy do môi trường/tài khoản/dịch vụ; CHƯA KIỂM THỬ khi chưa thực hiện. Không đổi trạng thái chỉ dựa trên mô tả thiết kế.

### 9.8.2. Nhật ký kiểm thử có thể tái lập

| Trường thông tin | Giá trị cần ghi |
|---|---|
| Ngày/giờ kiểm thử | [dd/mm/yyyy – hh:mm] |
| Backend | [URL Render hoặc localhost] |
| Phiên bản mã nguồn | [Git commit hash/branch] |
| Thiết bị Android | [Hãng, model, Android version] |
| Phiên bản ứng dụng | [version/build number] |
| Tài khoản kiểm thử | [Admin/Patient giả lập; không ghi mật khẩu/token] |
| Người thực hiện | [Tên người thực hiện] |
| Kết quả tổng hợp | [Số PASS / FAIL / BLOCKED / CHƯA KIỂM THỬ] |

Không đưa mật khẩu, JWT, MongoDB URI hoặc dữ liệu cá nhân thật vào ảnh minh chứng.

## 9.9. Những vấn đề gặp phải trong quá trình thực hiện

| STT | Vấn đề | Nguyên nhân | Phương án xử lý |
|---|---|---|---|
| 01 | Không chạy được npm trên PowerShell | Chính sách thực thi script | Sử dụng npm.cmd và npx.cmd |
| 02 | Không tìm thấy package.json | Chạy lệnh sai thư mục | Chuyển vào thư mục mobile |
| 03 | EAS không có quyền truy cập | Đăng nhập sai tài khoản Expo | Đăng nhập tài khoản thanhphuc79 |
| 04 | API trả HTTP 401 | Thiếu hoặc sai token | Đăng nhập lại và kiểm tra JWT |
| 05 | Địa chỉ Backend không thống nhất | Cấu hình Render khác nhau | Đối chiếu và thống nhất URL |
| 06 | Trùng lịch khám | Bệnh nhân gửi nhiều yêu cầu | Kiểm tra dữ liệu trước khi đặt |
| 07 | Vượt sức chứa | Nhiều yêu cầu đồng thời | Cập nhật có điều kiện và Transaction |
| 08 | Liên kết Postman chưa có tệp | Chưa đưa Collection lên GitHub | Bổ sung Collection và Environment |

## 9.10. Kịch bản video demo

| Thời gian dự kiến | Nội dung |
|---|---|
| 00:00 – 00:20 | Giới thiệu sinh viên và chủ đề |
| 00:20 – 00:45 | Giới thiệu kiến trúc và GitHub |
| 00:45 – 01:20 | Đăng nhập Website và Dashboard |
| 01:20 – 02:00 | Quản lý chuyên khoa, bác sĩ và lịch khám |
| 02:00 – 02:40 | Đăng nhập Android và đặt lịch |
| 02:40 – 03:15 | Đổi, hủy và theo dõi phiếu hẹn |
| 03:15 – 03:50 | Xác nhận, tiếp nhận và hoàn thành trên Website |
| 03:50 – 04:20 | Kiểm tra đồng bộ dữ liệu |
| 04:20 – 04:50 | Minh họa Postman và MongoDB |
| 04:50 – 05:10 | Giới thiệu APK và kết thúc |

Tên video dự kiến:

```text
VoThanhPhuc_CDCNTT18A22_ChuDe29.mp4
```

**Video demo:** [🎬 Võ Thành Phúc – CDCNTT18A22 – Chủ đề 29](https://drive.google.com/file/d/1OsjUw1TQBokOdAVOOVMuwSNt2cl0UWY3/view?usp=sharing)
## 9.11. Nội dung chuẩn bị bảo vệ trực tiếp

- Giới thiệu bài toán thực tế.
- Giải thích hai vai trò người dùng.
- Giải thích kiến trúc MVC.
- Giải thích quan hệ giữa các collection.
- Giải thích quy trình xác thực JWT.
- Trình bày cách kiểm tra quyền sở hữu phiếu hẹn.
- Giải thích cách cấp số thứ tự.
- Giải thích cơ chế xử lý ca khám đầy.
- Giải thích MongoDB Transaction.
- Trình diễn CRUD trên Website.
- Trình diễn thao tác trên Android.
- Trình diễn 6 kịch bản tích hợp bắt buộc.
- Trình diễn kiểm thử API bằng Postman.
- Giải thích luồng dữ liệu từ giao diện đến MongoDB.
- Thực hiện chỉnh sửa mã nguồn theo yêu cầu của giảng viên.

## 9.12. Checklist nghiệm thu

### Backend và Website

- [x] Xây dựng Backend NodeJS và Express.
- [x] Tổ chức mã nguồn theo MVC.
- [x] Sử dụng MongoDB Atlas.
- [x] Có ít nhất 3 collection nghiệp vụ.
- [x] Xây dựng các chức năng CRUD danh mục.
- [x] Xây dựng chức năng tìm kiếm và lọc dữ liệu.
- [x] Có ít nhất 15 REST API.
- [x] Có trên 5 trang chức năng Website.
- [x] Xây dựng Dashboard.
- [x] Xác thực JWT.
- [x] Phân quyền người dùng.
- [x] Có Middleware xử lý lỗi.
- [x] Có liên kết triển khai Render.

### React Native

- [x] Xây dựng ứng dụng React Native.
- [x] Có trên 5 màn hình.
- [x] Tổ chức Component.
- [x] Sử dụng State và Hooks.
- [x] Sử dụng React Navigation.
- [x] Sử dụng Axios kết nối API.
- [x] Sử dụng SecureStore.
- [x] Có chức năng đặt lịch và xem phiếu hẹn.
- [x] Có chức năng hủy lịch.
- [x] Có liên kết EAS Build Android.
- [ ] Xác nhận chức năng đổi lịch và lịch sử trên APK cuối.
- [ ] Xác nhận hoạt động khi mất mạng trên thiết bị Android.

### Tài liệu và sản phẩm

- [x] Repository GitHub FinalExam.
- [x] README.md.
- [x] DOC.md.
- [x] Postman Collection.
- [x] Postman Environment.
- [x] Tài liệu kiểm thử.
- [x] 34 ảnh minh chứng trong README.
- [ ] Xác nhận kết quả 6 kịch bản tích hợp.
- [ ] Kiểm tra tài khoản demo phục vụ bảo vệ.
- [ ] Kiểm tra và thay đổi thông tin xác thực từng công khai.
- [x] Bổ sung video demo.
- [ ] Kiểm tra toàn bộ liên kết trước khi nghiệm thu.

### 9.12.1. Checklist đối chiếu API và tài liệu bàn giao

- [ ] Mở Postman Collection và xác nhận chính xác 24 request đang có.
- [ ] Đối chiếu từng request theo cặp Method + URL với 27 endpoint tại mục 6.2.
- [ ] Bổ sung request cho endpoint còn thiếu nếu endpoint thực sự được triển khai.
- [ ] Chạy Postman Runner trên Backend đang hoạt động và lưu kết quả.
- [ ] Ghi số request PASS/FAIL theo lần chạy, không suy ra từ số lượng request.
- [ ] Kiểm tra URL Backend trong `mobile/services/api.js`, Postman Environment và Render phải thống nhất.
- [ ] Kiểm tra liên kết GitHub, Website, APK, Expo, README, Collection, Environment và video ở chế độ người chấm có thể truy cập.
- [ ] Kiểm tra không công khai `.env`, JWT, mật khẩu, token hoặc MongoDB URI.

### 9.12.2. Danh sách ảnh minh chứng cần bổ sung

| Tên ảnh gợi ý | Nội dung | Nguồn chụp |
|---|---|---|
| `35-wireframe-website.png` | Wireframe Website trong tài liệu hoặc công cụ thiết kế | Bản thiết kế |
| `36-wireframe-android.png` | Wireframe Android | Bản thiết kế |
| `37-postman-api-mapping.png` | Danh sách request đối chiếu endpoint | Postman |
| `38-test-t01-login.png` | Đăng nhập hai nền tảng | Website + Android |
| `39-test-t02-sync.png` | Dữ liệu Website hiển thị Android | Hai nền tảng |
| `40-test-t03-sync.png` | Hủy lịch Android, Website cập nhật | Hai nền tảng |
| `41-test-t04-validation.png` | HTTP lỗi dữ liệu đầu vào | Postman |
| `42-test-t05-authorization.png` | Chặn truy cập phiếu người khác | Postman |
| `43-test-t06-offline.png` | Xử lý mất mạng | Thiết bị Android |
| `44-favorite-persist.png` | Yêu thích còn sau khi mở lại app (nếu đã triển khai) | Thiết bị Android |

Các tên ảnh là đề xuất. Chỉ đưa vào README và đánh dấu đã có sau khi ảnh thật được chụp và lưu đúng đường dẫn.

## 9.13. Hạn chế và hướng phát triển

### Hạn chế

- Hệ thống sử dụng dữ liệu giả lập.
- Chưa hỗ trợ thanh toán trực tuyến.
- Chưa có vai trò riêng dành cho bác sĩ.
- Chưa tích hợp thông báo nhắc lịch tự động.
- Chưa quản lý bệnh án điện tử chuyên sâu.
- Dịch vụ Render miễn phí có thể cần thời gian khởi động.

### Hướng phát triển

- Bổ sung chức năng thông báo nhắc lịch.
- Tích hợp mã QR cho phiếu hẹn.
- Bổ sung vai trò nhân viên tiếp nhận.
- Bổ sung vai trò bác sĩ.
- Tích hợp thanh toán trực tuyến.
- Xây dựng hồ sơ bệnh án điện tử.
- Phát triển chức năng đánh giá bác sĩ.
- Xây dựng biểu đồ thống kê nâng cao.
- Xuất báo cáo PDF và Excel.
- Phát triển phiên bản iOS.
- Tối ưu khả năng xử lý nhiều yêu cầu đồng thời.

## 9.14. Kết luận

Dự án PHÚC CLINIC – SMART HEALTH được xây dựng nhằm hỗ trợ quản lý phòng khám và đặt lịch khám trực tuyến thông qua hai nền tảng Website và Android.

Hệ thống sử dụng Backend NodeJS, ExpressJS và MongoDB Atlas để quản lý dữ liệu tập trung, cung cấp REST API và xử lý các nghiệp vụ liên quan đến chuyên khoa, bác sĩ, bệnh nhân, lịch khám và phiếu hẹn.

Thông qua quá trình thực hiện dự án, sinh viên đã vận dụng kiến thức về phân tích yêu cầu, thiết kế cơ sở dữ liệu, lập trình Backend, xây dựng giao diện Website, phát triển ứng dụng React Native, xác thực người dùng, kiểm thử API và triển khai sản phẩm.

Dự án giúp sinh viên rèn luyện kỹ năng tổ chức mã nguồn, xử lý nghiệp vụ, tích hợp dữ liệu giữa các nền tảng và quản lý phiên bản bằng GitHub.

---

# PHỤ LỤC A. TÀI LIỆU THAM KHẢO

| STT | Tài liệu | Đường dẫn |
|---|---|---|
| 01 | NodeJS | https://nodejs.org |
| 02 | ExpressJS | https://expressjs.com |
| 03 | MongoDB | https://www.mongodb.com/docs |
| 04 | Mongoose | https://mongoosejs.com |
| 05 | React Native | https://reactnative.dev |
| 06 | Expo | https://docs.expo.dev |
| 07 | React Navigation | https://reactnavigation.org |
| 08 | Expo SecureStore | https://docs.expo.dev/versions/latest/sdk/securestore/ |
| 09 | Axios | https://axios-http.com |
| 10 | Postman | https://learning.postman.com |
| 11 | Render | https://render.com/docs |
| 12 | GitHub | https://docs.github.com |

# PHỤ LỤC B. DANH SÁCH TỆP BÀN GIAO

| Tệp hoặc thư mục | Nội dung |
|---|---|
| [backend](./backend) | Mã nguồn Backend và Website |
| [mobile](./mobile) | Mã nguồn ứng dụng React Native |
| [README.md](./README.md) | Hướng dẫn chạy và ảnh minh chứng |
| [DOC.md](./DOC.md) | Phân tích và thiết kế hệ thống |
| [Postman Collection](./PHUC-CLINIC.postman_collection.json) | Bộ 24 yêu cầu kiểm thử |
| [Postman Environment](./PHUC-CLINIC.postman_environment.json) | Biến môi trường mẫu |
| [KIEM-THU-29.md](./KIEM-THU-29.md) | Hướng dẫn kiểm thử nghiệp vụ |

---

<div align="center">

# 🏥 PHÚC CLINIC – SMART HEALTH

**Chăm sóc sức khỏe – Kết nối công nghệ**

**Sinh viên thực hiện: Võ Thành Phúc**

**MSSV: CDCNTT18A22**

**Lớp: CDCNTT18A**

**DỰ ÁN KẾT THÚC MÔN NODEJS & REACT NATIVE**

© 2026 PHÚC CLINIC – SMART HEALTH

</div>
