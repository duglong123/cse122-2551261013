# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

Trang mô phỏng một tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu: nhập Ngày – Tháng – Năm, bấm **In lịch** để tờ lịch cập nhật ngay (không tải lại trang) cùng thứ trong tuần và lời chào theo buổi trong ngày.

## Giao diện hoàn thiện

<div align="center">
  <img src="../Reference/ex12.png" alt="Giao diện hoàn thiện Bài 12 - Ứng dụng In lịch tờ" width="100%">
</div>

## Kỹ thuật áp dụng

- **JavaScript & Date:** Tạo ngày bằng đối tượng `Date` (dùng `setFullYear(year, monthIndex, day)` để hỗ trợ cả năm < 100), kiểm tra ngày hợp lệ (ví dụ 30/02 bị từ chối), tính thứ bằng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- **Xử lý biểu mẫu:** Lắng nghe sự kiện `submit`, chặn tải lại trang bằng `event.preventDefault()`, báo lỗi bằng vùng `role="alert"` và `aria-invalid` trên ô nhập.
- **Lời chào theo giờ:** `new Date().getHours()` → “Chào buổi sáng!” (trước 12h), “Chào buổi chiều!” (12h–17h), “Chào buổi tối!” (từ 18h).
- **HTML5 ngữ nghĩa & Accessibility:** `<main>`, `<header>`, `<section>` kết hợp `aria-labelledby` / `aria-describedby`, `<label for>` khớp `id`, vùng kết quả `role="status"` + `aria-live="polite"`.
- **CSS & Responsive:** Biến CSS `:root`, ảnh nền lặp `images/Nen.gif`, khung `420px` nền `rgba(255, 255, 255, 0.94)`, form `display: flex`; `@media (max-width: 900px)`, `@media (max-width: 600px)` và `@media (prefers-reduced-motion: reduce)`.
- **Tên selector theo đề:** giữ nguyên `.khung-bai`, `.tolich#ketqua`, `.nam`, `.thang`, `.ngay`, `.thu`, `.chao#loi-chao`, `#formlich` như bảng thông số của đề.

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── Nen.gif
└── js/
    └── script.js
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** (không cần bước build hay thư viện ngoài).

## Nguồn hình ảnh (Wikimedia Commons)

| Tệp ảnh | Mô tả | Nguồn | Giấy phép |
| --- | --- | --- | --- |
| `images/Nen.gif` | Ảnh nền giấy kraft lặp liền mạch (tác giả Coyau), được thu nhỏ còn 256×256 px và lưu sang định dạng GIF | [File:Kraft tileable 1024x1024.png](https://commons.wikimedia.org/wiki/File:Kraft_tileable_1024x1024.png) | Public domain |