# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

Trang giới thiệu địa danh du lịch tĩnh về đồi cát Mũi Né (Bình Thuận), xây dựng bằng HTML5 ngữ nghĩa, bố cục CSS Grid 2 cột ảnh trái – chữ phải, tiêu đề đổ bóng kép và khung nội dung viền nét đứt.

## Giao diện hoàn thiện

![Preview ex19](images/preview.png)

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Tách riêng `<header>` và `<main>` ngang cấp (không đặt `<header>` bên trong `<main>`), kết hợp `<figure>`, `aria-labelledby`, mô tả `alt` chi tiết kèm `width`/`height`/`loading="lazy"`/`decoding="async"` và nhấn mạnh từ khóa địa danh bằng `<strong>`.
- **CSS Grid 2 cột:** Bố cục ảnh trái cố định `300px`, tiêu đề và nội dung phải linh hoạt `1fr` (`grid-template-columns: 300px 1fr; column-gap: 28px;`).
- **Hiệu ứng chữ & viền CSS3:** Tiêu đề màu vàng đồng `#C9A227` cỡ `28px` với bóng đổ kép (`text-shadow`), ảnh bo góc `8px` kèm `box-shadow`, và khung văn bản viền nét đứt `2px dashed #E07B00`.
- **Responsive, Dark Mode & CSS hiện đại:** Biến CSS `:root`, `color-scheme: light dark`, hỗ trợ `@media (prefers-color-scheme: dark)`, co giãn mượt trên tablet (`@media (max-width: 900px)`) và mobile (`@media (max-width: 600px)`), cùng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── muine.jpg
    └── preview.png
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web, hoặc chạy máy chủ cục bộ:

```bash
cd ex19
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

## Nguồn hình ảnh (Wikimedia Commons)

| Tệp ảnh | Nội dung | Nguồn | Giấy phép |
| --- | --- | --- | --- |
| `images/muine.jpg` | Đồi cát Mũi Né nhìn từ trên cao bên hồ nước và biển (`800×600`) | [File:Mui Ne - Dune shades.jpg](https://commons.wikimedia.org/wiki/File:Mui_Ne_-_Dune_shades.jpg) | CC BY-SA 4.0 |

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
