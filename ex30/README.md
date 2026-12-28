# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

Trang quản trị học phần Web hoàn chỉnh (`CSE.TLU Admin`) gồm thanh điều hướng bên trái cố định `230px`, thanh tiêu đề, 4 thẻ chỉ số KPI kèm thanh tiến độ và danh sách tiến độ theo chương, xây dựng trên nền tảng **Bootstrap 6.0.0-alpha.2**.

## Giao diện hoàn thiện

![Preview ex30](images/preview.png)

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Tách riêng `<header>` và `<main>` ngang cấp bên trong cột nội dung chính (không đặt `<header>` bên trong `<main>`), gắn `<aside>`, `<nav>`, `aria-labelledby`, `aria-current="page"`, cùng `role="progressbar"` và `aria-valuenow` / `aria-valuemin` / `aria-valuemax` cho 4 thanh tiến độ.
- **Bootstrap 6.0.0-alpha.2 (CDN):** Nạp `bootstrap.min.css` và `bootstrap.bundle.min.js` (`type="module"`). Sử dụng `.container-fluid.px-0 > .row.g-0.min-vh-100`, thanh bên `.sidebar.bg-inverse.fg-white.p-5`, lưới KPI `4 × .md:col-3`, `.progress-bar.theme-*`, `.card-header.bg-white.fw-bold` và `.list-group.list-group-flush` kèm `.badge.theme-*`.
- **Responsive, Dark Mode & CSS hiện đại:** Biến CSS `:root`, `color-scheme: light dark`, hỗ trợ `@media (prefers-color-scheme: dark)`, thu gọn sidebar trên tablet (`@media (max-width: 900px)`) và xếp dọc toàn khung trên mobile (`@media (max-width: 600px)`), cùng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex30/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── preview.png
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web có kết nối Internet (để nạp Bootstrap 6 CDN), hoặc chạy máy chủ cục bộ:

```bash
cd ex30
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
