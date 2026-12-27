# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Trang cổng thông tin 4 vùng (`banner`, `menu`, `main`, `qc`) xây dựng bằng CSS Grid Template Areas thay thế hoàn toàn thẻ `<frameset>` lỗi thời, kèm quy tắc `@media` responsive co giãn về 2 cột (tablet) và 1 cột (mobile).

## Giao diện hoàn thiện

![Preview ex21](images/preview.png)

## Kỹ thuật áp dụng

- **CSS Grid Template Areas:** Khai báo `grid-template-areas: "banner banner banner" "menu main qc"` với kích thước `200px 1fr 220px`; chuyển thành 2 cột tại `@media (max-width: 900px)` và 1 cột xếp dọc tại `@media (max-width: 600px)`.
- **Màu sắc & thành phần theo đặc tả:** Banner đỏ `#C62828` kết hợp ảnh nền `images/Nen_banner.jpg` và biểu trưng `images/LogoTT.gif`; menu dọc bên trái nền chuyển sắc `#C62828 → #8E0000` gồm 4 liên kết điều hướng nội bộ; vùng nội dung chính hiển thị bài tập HTML cơ bản; cột quảng cáo bên phải chứa `images/Qcao01.gif` và `images/Qcao02.gif`.
- **HTML5 ngữ nghĩa & Accessibility:** Bốn vùng `<header>`, `<nav>`, `<main>`, `<aside>` là các phần tử anh em (không lồng `<header>` trong `<main>`); mọi ảnh đều có `width` / `height` đúng kích thước gốc, `alt` mô tả sát nội dung, `loading="lazy"` và `decoding="async"`.
- **Dark mode & Giảm chuyển động:** Hỗ trợ `color-scheme: light dark` với `@media (prefers-color-scheme: dark)` có độ tương phản rõ ràng, và `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    ├── Qcao02.gif
    └── preview.png
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy máy chủ tĩnh cục bộ tại thư mục `ex21/`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`. Không cần bước build hay thư viện ngoài.

## Nguồn hình ảnh (Wikimedia Commons)

| Tệp ảnh | Vai trò | Kích thước | Nguồn | Giấy phép |
| --- | --- | --- | --- | --- |
| `images/LogoTT.gif` | Biểu trưng banner (HTML5 Badge, chuyển sang GIF nền trắng 96×96) | 96×96 | [File:HTML5 Badge.svg](https://commons.wikimedia.org/wiki/File:HTML5_Badge.svg) | CC BY 3.0 |
| `images/Nen_banner.jpg` | Ảnh nền hoạ tiết tròn đỏ (cắt dải ngang 960×240 từ tác phẩm gốc) | 960×240 | [File:Sheet with overall red circular pattern Met DP887077.jpg](https://commons.wikimedia.org/wiki/File:Sheet_with_overall_red_circular_pattern_Met_DP887077.jpg) | CC0 |
| `images/Qcao01.gif` | Quảng cáo 1 (laptop lập trình, chuyển sang GIF 240×160) | 240×160 | [File:Laptop Programmcode.jpg](https://commons.wikimedia.org/wiki/File:Laptop_Programmcode.jpg) | CC0 |
| `images/Qcao02.gif` | Quảng cáo 2 (người dùng smartphone & laptop, chuyển sang GIF 240×160) | 240×160 | [File:Man with smartphone and laptop (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Man_with_smartphone_and_laptop_(Unsplash).jpg) | CC0 |

## Tác giả

- **Họ tên:** Nông Tiến Dũng
- **MSSV:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
