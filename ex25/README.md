# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

Trang chủ giới thiệu 3 điểm đến du lịch Việt Nam của **CSE.TLU Travel** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp thanh điều hướng co giãn dạng Drawer, khối Hero tiện ích, lưới 12 cột (`md:col-4`) và hệ thống Card đồng chiều cao.

## Giao diện hoàn thiện

![Preview ex25](images/preview.png)

## Kỹ thuật áp dụng

- **Bootstrap 6 (CDN dạng module):** Nạp `bootstrap.min.css` trước `css/style.css` và nạp `bootstrap.bundle.min.js` với `type="module"` để kích hoạt cơ chế mở/đóng Drawer menu (`data-bs-toggle="drawer"` / `data-bs-dismiss="drawer"`).
- **HTML5 ngữ nghĩa & Accessibility:** Đặt `<header>`, `<main>` và `<footer>` là ba vùng landmark ngang hàng (không đặt `<header>` bên trong `<main>`), kết hợp `<section>`, `<article class="card">`, `aria-label` / `aria-labelledby`, `aria-current="page"` trên mục **Trang chủ**, cùng đầy đủ `width`, `height`, `loading="lazy"`, `decoding="async"` và `alt` khớp nội dung từng ảnh.
- **Bố cục Navbar, Hero & Grid:** Thanh `.navbar.lg:navbar-expand.bg-primary` dùng `data-bs-theme="dark"` và `.drawer.drawer-end`; khối Hero dùng `.p-7.mb-7.bg-white.rounded-5.shadow-sm`; lưới `.row.g-7` chia 3 cột bằng `.md:col-4` trên màn hình ≥ 768px và xếp chồng 1 cột trên màn hình nhỏ; `.card-img-top` cố định `height: 180px; object-fit: cover;` để 3 ảnh đồng chiều cao.
- **Chế độ tối & Responsive:** Hỗ trợ `color-scheme: light dark` và `@media (prefers-color-scheme: dark)` giữ độ tương phản tốt; tinh chỉnh thêm cho `@media (max-width: 900px)`, `@media (max-width: 600px)` và tôn trọng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    └── preview.png
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web (cần kết nối Internet để tải Bootstrap 6 CDN) hoặc chạy máy chủ tĩnh cục bộ tại thư mục `ex25/`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000/` trên trình duyệt (lưu ý `type="module"` hoạt động tốt nhất qua HTTP/Live Server).

## Nguồn hình ảnh (Wikimedia Commons)

| Tệp ảnh | Danh thắng | Nguồn | Giấy phép |
| --- | --- | --- | --- |
| `images/1-vinh-ha-long.jpg` | Vịnh Hạ Long | [File:Ha Long Bay in 2019.jpg](https://commons.wikimedia.org/wiki/File:Ha_Long_Bay_in_2019.jpg) | CC BY-SA 4.0 |
| `images/3-thac-ban-gioc.jpg` | Thác Bản Giốc | [File:Bangioc9tam.jpg](https://commons.wikimedia.org/wiki/File:Bangioc9tam.jpg) | CC BY 2.0 |
| `images/4-fansipan.jpg` | Đỉnh Fansipan | [File:Fansipan Summit.jpg](https://commons.wikimedia.org/wiki/File:Fansipan_Summit.jpg) | CC BY-SA 3.0 de |

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
