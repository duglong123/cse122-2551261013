# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Trang minh hoạ kỹ thuật Dark / Light Theme hiện đại bằng biến CSS (Custom Properties) trong `:root` và `body.toi`, kết hợp nút gạt (Toggle Switch) điều khiển bằng JavaScript và hiệu ứng chuyển màu mượt `transition`.

## Giao diện hoàn thiện

![Preview ex22](images/preview.png)

## Kỹ thuật áp dụng

- **Biến CSS theo đặc tả:** Chế độ Sáng (`:root` / `body.sang`) dùng `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`; chế độ Tối (`body.toi` và `@media (prefers-color-scheme: dark)`) dùng `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
- **Nút gạt viên thuốc (`.cong-gat`):** Kích thước `64px × 32px` với chấm tròn trắng `24px × 24px` trượt ngang mượt mà bằng `transform: translateX(32px)`.
- **JavaScript chuyển đổi & ghi nhớ trạng thái:** `js/script.js` bật/tắt `.toi` và `.sang` trên `<body>` (mặc định theo `prefers-color-scheme` của hệ thống để tránh chớp sai màu FOUC khi tải trang), cập nhật `aria-checked`, dòng trạng thái `role="status"` + `aria-live="polite"`, và lưu lựa chọn vào `localStorage` (có `try/catch` an toàn).
- **HTML5 ngữ nghĩa & Accessibility:** `<header class="thanh-dau">`, `<main class="card-list">` và `<footer class="status-bar">` là các phần tử anh em (không lồng `<header>` trong `<main>`); nút gạt dùng `role="switch"` và `:focus-visible`.
- **Responsive & Giảm chuyển động:** Co giãn cho tablet (`@media (max-width: 900px)`) và mobile (`@media (max-width: 600px)`); tắt `transition` khi bật `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex22/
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

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy máy chủ tĩnh cục bộ tại thư mục `ex22/`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`. Không cần bước build hay thư viện ngoài; giao diện không dùng ảnh ngoài (chỉ có `images/preview.png` minh hoạ cho README).

## Tác giả

- **Họ tên:** Nông Tiến Dũng
- **MSSV:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
