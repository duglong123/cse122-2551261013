# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

Trang giới thiệu hành trình du lịch khám phá 3 danh thắng Việt Nam, kết hợp thành phần **Carousel** (trình chiếu ảnh) và **Nav Pills / Tab Content** của **Bootstrap 6.0.0-alpha.2**.

## Giao diện hoàn thiện

![Preview ex28](images/preview.png)

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Tách riêng `<header>` và `<main>` ngang cấp (không đặt `<header>` bên trong `<main>`), gắn `aria-labelledby`, `role="tablist"` / `role="tab"` / `role="tabpanel"`, `aria-controls`, `aria-selected`, `aria-current="true"`, nhãn ẩn `.visually-hidden` và `<img>` đầy đủ `width`/`height`/`loading="lazy"`/`decoding="async"`.
- **Bootstrap 6.0.0-alpha.2 (CDN):** Nạp `bootstrap.min.css` và `bootstrap.bundle.min.js` dạng `type="module"`. Sử dụng `.carousel.carousel-overlay.slide` với `data-bs-autoplay="true"`, hộp chú thích dựng bằng lớp tiện ích (`.position-absolute.bottom-0.start-50.translate-middle-x.mb-12`), `.carousel-overlay-controls` (`.btn-icon.btn-subtle.theme-secondary` + `.carousel-indicators`).
- **Nav Pills & Tab Content:** Bọc `.nav.nav-pills` trong `.d-flex.justify-content-center.mt-9`, dùng `data-bs-toggle="tab"` để chuyển giữa 3 mục **Giới thiệu**, **Lịch trình**, **Chi phí**.
- **Responsive, Dark Mode & CSS hiện đại:** Biến CSS `:root`, `color-scheme: light dark`, hỗ trợ `@media (prefers-color-scheme: dark)`, co giãn ảnh trên tablet (`@media (max-width: 900px)`) và mobile (`@media (max-width: 600px)`), cùng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    └── preview.png
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web có kết nối Internet (để nạp Bootstrap 6 CDN), hoặc chạy máy chủ cục bộ:

```bash
cd ex28
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

## Nguồn hình ảnh (Wikimedia Commons)

| Tệp ảnh | Danh thắng | Nguồn | Giấy phép |
| --- | --- | --- | --- |
| `images/1-vinh-ha-long.jpg` | Vịnh Hạ Long (`960×673`) | [File:Ha Long Bay in 2019.jpg](https://commons.wikimedia.org/wiki/File:Ha_Long_Bay_in_2019.jpg) | CC BY-SA 4.0 |
| `images/2-son-doong.jpg` | Hang Sơn Đoòng (`960×1218`) | [File:Son Doong Cave 5.jpg](https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_5.jpg) | CC BY-SA 2.0 |
| `images/3-thac-ban-gioc.jpg` | Thác Bản Giốc (`960×554`) | [File:Bangioc9tam.jpg](https://commons.wikimedia.org/wiki/File:Bangioc9tam.jpg) | CC BY 2.0 |

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
