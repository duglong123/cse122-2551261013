# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Trang thư viện ảnh 3 cột hiển thị 6 danh thắng Việt Nam với hiệu ứng phóng to mượt mà khi rê chuột (Hover Zoom) và lớp phủ chú thích chuyển sắc ở đáy mỗi ảnh.

## Giao diện hoàn thiện

![Preview ex23](images/preview.png)

## Kỹ thuật áp dụng

- **Lưới ảnh 3 cột & Hover Zoom:** Lưới CSS Grid `repeat(3, 1fr)` (`gap: 18px`); mỗi ô `.o-anh` bo góc `12px`, `overflow: hidden`, đổ bóng mềm; ảnh cao `180px` (`object-fit: cover`) phóng to bằng `.o-anh:hover img { transform: scale(1.12); }` kết hợp hỗ trợ bàn phím (`tabindex="0"` + `:focus-visible`).
- **Lớp phủ chuyển sắc (`.lop-phu`):** Đặt `position: absolute; inset: auto 0 0 0;` với `linear-gradient(to bottom, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.78))` đảm bảo chữ trắng rõ nét trên mọi ảnh.
- **HTML5 ngữ nghĩa & Accessibility:** Đặt `<header class="gallery-header">` và `<main class="gallery-main">` là hai phần tử anh em (không lồng `<header>` trong `<main>`), dùng `<figure>` / `<figcaption>`, `alt` mô tả sát nội dung ảnh thật, đầy đủ `width` / `height` đúng kích thước gốc, `loading="lazy"` và `decoding="async"`.
- **Dark mode & Responsive:** Hỗ trợ `color-scheme: light dark` với `@media (prefers-color-scheme: dark)`, co giãn 3 → 2 → 1 cột bằng `@media (max-width: 900px)` và `@media (max-width: 600px)`, tắt zoom/transition khi bật `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── preview.png
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy máy chủ tĩnh cục bộ tại thư mục `ex23/`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`. Không cần bước build hay thư viện ngoài.

## Nguồn hình ảnh (Wikimedia Commons)

| Tệp ảnh | Danh thắng | Kích thước | Nguồn | Giấy phép |
| --- | --- | --- | --- | --- |
| `images/1-vinh-ha-long.jpg` | Vịnh Hạ Long | 960×673 | [File:Ha Long Bay in 2019.jpg](https://commons.wikimedia.org/wiki/File:Ha_Long_Bay_in_2019.jpg) | CC BY-SA 4.0 |
| `images/2-son-doong.jpg` | Hang Sơn Đoòng | 960×1218 | [File:Son Doong Cave 5.jpg](https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_5.jpg) | CC BY-SA 2.0 |
| `images/3-thac-ban-gioc.jpg` | Thác Bản Giốc | 960×554 | [File:Bangioc9tam.jpg](https://commons.wikimedia.org/wiki/File:Bangioc9tam.jpg) | CC BY 2.0 |
| `images/4-fansipan.jpg` | Fansipan | 960×869 | [File:Fansipan Summit.jpg](https://commons.wikimedia.org/wiki/File:Fansipan_Summit.jpg) | CC BY-SA 3.0 de |
| `images/5-mekong.jpg` | Đồng bằng sông Cửu Long | 960×450 | [File:Can Tho-2 (41782252225).jpg](https://commons.wikimedia.org/wiki/File:Can_Tho-2_(41782252225).jpg) | CC BY 2.0 |
| `images/6-phong-nha.jpg` | Động Phong Nha | 960×720 | [File:PhongNhaCave2.jpg](https://commons.wikimedia.org/wiki/File:PhongNhaCave2.jpg) | CC BY-SA 3.0 |

## Tác giả

- **Họ tên:** Nông Tiến Dũng
- **MSSV:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
