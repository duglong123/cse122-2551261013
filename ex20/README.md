# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Ứng dụng web tĩnh tương tác cho phép thử nghiệm 13 hiệu ứng ảnh hiện đại (thay thế IE Filter cũ) bằng CSS3 `filter`, `transform`, `mask-image` và bộ lọc SVG `<filter id="song">`, kèm tiêu đề nghệ thuật vàng ánh kim chuyển sắc.

## Giao diện hoàn thiện

![Preview ex20](images/preview.png)

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Tách riêng `<header>` và `<main>` ngang cấp (không đặt `<header>` bên trong `<main>`), kết hợp `<section>`, `<figure>`, `<figcaption>`, `aria-labelledby`, `role="group"`, `aria-pressed` cho 13 nút điều khiển, vùng `aria-live="polite"` và `<img>` đầy đủ `width`/`height`/`loading="lazy"`/`decoding="async"`.
- **Bộ chọn theo đặc tả đề (`Docs/ex20.pdf`):** Giữ nguyên `.khung-anh` (nền tối `#1c2226`, bo góc `12px`), `.thanh-nut` (13 nút điều khiển, nút active `#0d6efd`), và SVG filter `<filter id="song">` tạo hiệu ứng gợn sóng **Wave**.
- **13 hiệu ứng CSS3 & SVG Filter:**
  - `Gray` (mặc định): `filter: grayscale(1)`
  - `Xray`: `filter: grayscale(1) invert(1) contrast(1.25)`
  - `Invert`: `filter: invert(1)`
  - `FlipH` / `FlipV`: `transform: scaleX(-1)` / `scaleY(-1)`
  - `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`: `filter: drop-shadow(...)`
  - `Blur`: `filter: blur(4px)`
  - `Wave`: `filter: url(#song)` (`feTurbulence` + `feDisplacementMap`)
  - `Mask`: `mask-image: radial-gradient(...)`
  - `Alpha`: `filter: opacity(0.35)`
- **Chữ vàng ánh kim:** Kết hợp `linear-gradient(...)` với `-webkit-background-clip: text` / `background-clip: text` và `color: transparent`.
- **Responsive, Dark Mode & CSS hiện đại:** Biến CSS `:root`, `color-scheme: light dark`, hỗ trợ `@media (prefers-color-scheme: dark)` (giữ tông tối đặc trưng sạch sẽ ở cả hai chế độ), co giãn mượt trên tablet (`@media (max-width: 900px)`) và mobile (`@media (max-width: 600px)`), cùng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── hoahong.gif
    └── preview.png
```

*Ghi chú: Tệp `js/script.js` được tách riêng để xử lý tương tác bấm chuyển 13 hiệu ứng sạch sẽ (không nhúng JavaScript nội tuyến trong `index.html`).*

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web, hoặc chạy máy chủ cục bộ:

```bash
cd ex20
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

## Nguồn hình ảnh (Wikimedia Commons)

| Tệp ảnh | Nội dung | Nguồn | Giấy phép |
| --- | --- | --- | --- |
| `images/hoahong.gif` | Hoa hồng đỏ còn đọng giọt sương (chuyển định dạng sang `GIF89a`, `420×294`) | [File:Rosa Precious platinum.jpg](https://commons.wikimedia.org/wiki/File:Rosa_Precious_platinum.jpg) | CC0 (Public Domain) |

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
