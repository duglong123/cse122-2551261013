# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

Biểu mẫu đăng ký tài khoản kiểm tra dữ liệu đầu vào phía trình duyệt bằng HTML5, CSS và JavaScript thuần: kiểm tra ngay khi gõ sửa (`input`) lẫn khi bấm nút **Đăng ký**, phản hồi trực quan bằng viền xanh/đỏ và thông báo chi tiết dưới từng trường.

## Giao diện hoàn thiện

![Preview ex17](images/preview.png)

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Sử dụng `<header>` và `<main class="form-body">` là hai thẻ ngang hàng bên trong `<form class="thedk" novalidate>` (không đặt `<header>` bên trong `<main>`, giữ đúng các thuộc tính khung trên `.thedk`), `<section class="field">` kết hợp `aria-labelledby` / `aria-describedby`, cặp `<label for>` khớp với `id` từng ô nhập; vùng thông báo `.tb` và `#form-result` có `aria-live="polite"`, trạng thái không hợp lệ cập nhật `aria-invalid`.
- **Kiểm tra dữ liệu phía trình duyệt (Client-side Validation):** `js/script.js` kiểm tra 4 trường theo đặc tả:
  1. **Họ và tên:** không để trống, tối thiểu 2 ký tự.
  2. **Email:** kiểm tra bằng biểu thức chính quy (có `@`, tên người dùng và tên miền hợp lệ như `an.nv@tlu.edu.vn`), kèm thông báo lỗi cụ thể từng trường hợp.
  3. **Mật khẩu:** tối thiểu 6 ký tự.
  4. **Xác nhận mật khẩu:** không rỗng và khớp chính xác với ô Mật khẩu (tự đối chiếu lại khi người dùng sửa mật khẩu).
- **Phản hồi trực quan theo đặc tả:** Khung rộng 560px, nền `#ffffff`, viền `#fed7aa`, bo góc 12px đặt trên nền trang `#fff7ed`; `input.loi` viền `2px solid #dc2626`, nền `#fef2f2` kèm `.tb.loi` chữ `#dc2626` (`✗ [Lý do lỗi]`); `input.ok` viền `2px solid #16a34a`, nền `#ffffff` kèm `.tb.ok` chữ `#16a34a` (`✓ Hợp lệ`); nút **Đăng ký** nền `#c2410c`, rộng 100%, bo góc 8px. Toàn bộ màu và kích thước khai báo qua biến CSS `:root`.
- **Chế độ tối & Responsive:** Hỗ trợ `color-scheme: light dark` và `@media (prefers-color-scheme: dark)` giữ độ tương phản tốt; co giãn theo `@media (max-width: 900px)`, `@media (max-width: 600px)` và tôn trọng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex17/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── preview.png
└── js/
    └── script.js
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy máy chủ tĩnh cục bộ tại thư mục `ex17/`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000/` trên trình duyệt (không cần bước build hay thư viện ngoài).

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
