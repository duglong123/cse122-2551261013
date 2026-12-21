# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

Trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên tiêu biểu của Việt Nam dạng lưới thẻ 3 cột × 2 hàng, kết xuất động bằng JavaScript từ mảng đối tượng (DOM API an toàn) và định kiểu bằng HTML5 ngữ nghĩa, CSS Grid.

## Giao diện hoàn thiện

<div align="center">
  <img src="../Reference/ex14.png" alt="Giao diện hoàn thiện Bài 14 - 6 kỳ quan thiên nhiên Việt Nam" width="100%">
</div>

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Sử dụng `<main>`, `<header>`, `<section>`, `<article>` kết hợp `aria-labelledby`, `aria-describedby`, `role="list"` / `role="listitem"` và mô tả `alt` chi tiết.
- **JavaScript kết xuất giao diện động:** Tách riêng `js/script.js` (nạp trước `</body>`), lưu dữ liệu 6 kỳ quan trong mảng đối tượng và tạo thẻ `<article class="the">` bằng `document.createElement` / `textContent` / `DocumentFragment` (không dùng `innerHTML`).
- **Bộ chọn theo đặc tả đề (`Docs/ex14.pdf`):** Giữ nguyên `<header>` (`#2E7D32` / `#FFEB3B`), `.dan-nhap` (`#1b5e20`, in nghiêng, viền dưới `#e0e6df`), `.luoi-ky-quan` (`repeat(3, 1fr)`, `gap: 18px`), và `.the` (viền `#e0e6df`, bo góc `8px`, ảnh cao `150px`, `object-fit: cover`, viền đáy `3px solid #2E7D32`).
- **Responsive & CSS hiện đại:** Biến CSS `:root`, co giãn 3 → 2 → 1 cột bằng `@media (max-width: 900px)` và `@media (max-width: 600px)`, cùng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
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

| Tệp ảnh | Kỳ quan | Nguồn | Giấy phép |
| --- | --- | --- | --- |
| `images/1-vinh-ha-long.jpg` | 1. Vịnh Hạ Long | [File:Ha Long Bay in 2019.jpg](https://commons.wikimedia.org/wiki/File:Ha_Long_Bay_in_2019.jpg) | CC BY-SA 4.0 |
| `images/2-son-doong.jpg` | 2. Hang Sơn Đoòng | [File:Son Doong Cave 5.jpg](https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_5.jpg) | CC BY-SA 2.0 |
| `images/3-thac-ban-gioc.jpg` | 3. Thác Bản Giốc | [File:Bangioc9tam.jpg](https://commons.wikimedia.org/wiki/File:Bangioc9tam.jpg) | CC BY 2.0 |
| `images/4-fansipan.jpg` | 4. Fansipan | [File:Fansipan Summit.jpg](https://commons.wikimedia.org/wiki/File:Fansipan_Summit.jpg) | CC BY-SA 3.0 de |
| `images/5-mekong.jpg` | 5. Đồng bằng sông Cửu Long | [File:Can Tho-2 (41782252225).jpg](https://commons.wikimedia.org/wiki/File:Can_Tho-2_(41782252225).jpg) | CC BY 2.0 |
| `images/6-phong-nha.jpg` | 6. Động Phong Nha | [File:PhongNhaCave2.jpg](https://commons.wikimedia.org/wiki/File:PhongNhaCave2.jpg) | CC BY-SA 3.0 |
