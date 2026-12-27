# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

Biểu mẫu đăng ký Câu lạc bộ Lập trình Web xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp kiểm tra hợp lệ HTML5 (`data-bs-validate`, `checkValidity()`) và phản hồi bằng JavaScript.

## Giao diện hoàn thiện

![Preview ex26](images/preview.png)

## Kỹ thuật áp dụng

- **Bootstrap 6 (CDN dạng module):** Nạp `bootstrap.min.css` trước `css/style.css`; nạp `bootstrap.bundle.min.js` với `type="module"` trước `js/script.js`.
- **HTML5 ngữ nghĩa & Accessibility:** Đặt `<header class="card-header">` và `<main class="card-body">` là hai vùng ngang hàng bên trong `.card.club-card` (`max-width: 720px`, không đặt `<header>` bên trong `<main>`); mọi điều khiển có `<label for>` khớp `id`; nhóm radio kỹ năng bọc bằng `<fieldset>` + `<legend>`; hộp thông báo `#ketQua` có `role="alert"` và `aria-live="polite"`.
- **Lưới biểu mẫu & thành phần Bootstrap 6:** `<form id="frmClb" class="row g-5" data-bs-validate>` với `.md:col-6.form-field` (Họ và tên, Mã sinh viên, Email, Lớp), `<select class="form-control">`, 3 radio `.radio` nằm ngang trong `.d-flex.flex-wrap.gap-7`, `<textarea class="form-control">`, checkbox `.check`, và 2 nút `.btn-solid.theme-secondary` / `.btn-solid.theme-success`.
- **Tương tác JavaScript:** Chặn gửi mặc định bằng `event.preventDefault()`, kiểm tra `checkValidity()`; khi hợp lệ ghi vào `#ketQua` bằng `textContent` theo mẫu `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …` và bỏ lớp `d-none`; khi bấm **Nhập lại** ẩn và xoá nội dung `#ketQua`.
- **Chế độ tối & Responsive:** Hỗ trợ `color-scheme: light dark` và `@media (prefers-color-scheme: dark)` tương phản rõ ràng; tinh chỉnh trên `@media (max-width: 900px)`, `@media (max-width: 600px)` và tôn trọng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex26/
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

Mở trực tiếp tệp `index.html` bằng trình duyệt web (cần kết nối Internet để tải Bootstrap 6 CDN) hoặc chạy máy chủ tĩnh cục bộ tại thư mục `ex26/`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000/` trên trình duyệt. Bài không sử dụng hình ảnh ngoài.

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
