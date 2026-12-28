# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

Trang quản trị hiển thị bảng kết quả học tập của 5 sinh viên với huy hiệu trạng thái và thanh phân trang tương tác, xây dựng trên nền tảng **Bootstrap 6.0.0-alpha.2**.

## Giao diện hoàn thiện

![Preview ex29](images/preview.png)

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Tách riêng `<header>` và `<main>` ngang cấp bên trong `.card-body.p-7` (không đặt `<header>` bên trong `<main>`), gắn `aria-labelledby`, `scope="col"` cho các cột bảng, `nav[aria-label]` và `aria-current="page"` / `aria-disabled="true"` cho phân trang.
- **Bootstrap 6.0.0-alpha.2 (CDN):** Nạp `bootstrap.min.css` và `bootstrap.bundle.min.js` (`type="module"`). Sử dụng `.table-responsive`, `.table.table-striped.table-hover.align-middle`, `<thead data-bs-theme="dark">`, huy hiệu `.badge.theme-primary` / `.badge.theme-success` / `.badge.theme-warning` và `.badge-lg`.
- **Phân trang tương tác:** Đoạn `<script type="module">` gọn nhẹ cập nhật trạng thái `.active`, `aria-current="page"` và khóa nút **Trước / Sau** khi bấm chuyển trang 1–3.
- **Responsive, Dark Mode & CSS hiện đại:** Biến CSS `:root`, `color-scheme: light dark`, hỗ trợ `@media (prefers-color-scheme: dark)`, co giãn trên tablet (`@media (max-width: 900px)`) và mobile (`@media (max-width: 600px)`, thanh cuộn ngang qua `.table-responsive`), cùng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex29/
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
cd ex29
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
