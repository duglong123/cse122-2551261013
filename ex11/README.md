# Bài 11: Thư viện ảnh danh thắng Việt Nam

Trang thư viện ảnh tĩnh giới thiệu 6 danh thắng tiêu biểu của Việt Nam, xây dựng bằng HTML5 ngữ nghĩa và CSS Grid trên giao diện nền tối hiện đại.

## Giao diện hoàn thiện

<div align="center">
  <img src="../Reference/ex11.png" alt="Giao diện hoàn thiện Bài 11 - Thư viện ảnh Việt Nam" width="100%">
</div>

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Sử dụng `<main>`, `<header>`, `<section>` kết hợp `aria-labelledby` / `aria-describedby`, cặp thẻ `<figure>` và `<figcaption>`, mô tả `alt` chi tiết cùng `loading="lazy"` và `decoding="async"`.
- **CSS Grid & đồng bộ khung ảnh:** Lưới 3 cột đều nhau (`repeat(3, 1fr)`, `gap: 18px`), đặt `figure { margin: 0; }` và đồng bộ kích thước ảnh bằng `height: 170px; object-fit: cover; display: block;`.
- **Responsive & CSS hiện đại:** Biến CSS `:root`, `color-scheme: dark`, co giãn 3 → 2 → 1 cột bằng `@media (max-width: 900px)` và `@media (max-width: 600px)`, cùng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex11/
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
    └── 6-phong-nha.jpg
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** (không cần bước build hay thư viện ngoài).

## Nguồn hình ảnh (Wikimedia Commons)

| Tệp ảnh | Danh thắng | Nguồn | Giấy phép |
| --- | --- | --- | --- |
| `images/1-vinh-ha-long.jpg` | Hình 1. Vịnh Hạ Long | [File:Ha Long Bay in 2019.jpg](https://commons.wikimedia.org/wiki/File:Ha_Long_Bay_in_2019.jpg) | CC BY-SA 4.0 |
| `images/2-son-doong.jpg` | Hình 2. Hang Sơn Đoòng | [File:Son Doong Cave 5.jpg](https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_5.jpg) | CC BY-SA 2.0 |
| `images/3-thac-ban-gioc.jpg` | Hình 3. Thác Bản Giốc | [File:Bangioc9tam.jpg](https://commons.wikimedia.org/wiki/File:Bangioc9tam.jpg) | CC BY 2.0 |
| `images/4-fansipan.jpg` | Hình 4. Fansipan | [File:Fansipan Summit.jpg](https://commons.wikimedia.org/wiki/File:Fansipan_Summit.jpg) | CC BY-SA 3.0 de |
| `images/5-mekong.jpg` | Hình 5. Đồng bằng sông Cửu Long | [File:Can Tho-2 (41782252225).jpg](https://commons.wikimedia.org/wiki/File:Can_Tho-2_(41782252225).jpg) | CC BY 2.0 |
| `images/6-phong-nha.jpg` | Hình 6. Động Phong Nha | [File:PhongNhaCave2.jpg](https://commons.wikimedia.org/wiki/File:PhongNhaCave2.jpg) | CC BY-SA 3.0 |
