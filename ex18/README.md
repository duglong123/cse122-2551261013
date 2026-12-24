# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

Trang bài viết ẩm thực tĩnh giới thiệu “Bông điên điển — Món ngon mùa nước nổi” cùng hộp chuyên đề “Hương vị miền Nam” chia 2 cột, xây dựng bằng HTML5 ngữ nghĩa và CSS Grid / Multi-column.

## Giao diện hoàn thiện

![Preview ex18](images/preview.png)

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Đặt `<header>` và `<main>` là hai thẻ ngang hàng bên trong `.article-wrapper` (không đặt `<header>` bên trong `<main>`), kết hợp `<article>`, `<figure>`, `<aside>`, `aria-labelledby`, `role="region"`, `aria-label` và ảnh khai báo đầy đủ `width="1280" height="1707" loading="lazy" decoding="async"` kèm `alt` chi tiết.
- **Tiêu đề 2 dòng & Drop Cap:** Tách dòng phụ đề bằng `h1 span { display: block; font-size: 0.6em; font-weight: 400; }` màu cam `#E65100`; phóng to chữ cái đầu chỉ cho đoạn văn đầu tiên bằng `.cot-bai p:first-of-type::first-letter` (`3rem`, `#E65100`).
- **CSS Grid & Multi-column:** Chia bố cục bài báo 2 cột tỉ lệ `2fr 1fr` (`gap: 14px 24px`) trên thẻ `<div class="cot-bai">` (tên lớp theo đặc tả của đề `Docs/ex18.pdf`) với 2 đoạn `<p>` ở cột trái và ảnh bo góc `8px` ở cột phải; chia danh sách 7 đặc sản trong `<aside>` thành 2 cột bằng `columns: 2`.
- **Chế độ tối & Responsive:** Hỗ trợ `color-scheme: light dark` và `@media (prefers-color-scheme: dark)` giữ độ tương phản rõ ràng; co giãn bố cục trên tablet (`@media (max-width: 900px)`) và mobile (`@media (max-width: 600px)`), cùng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── preview.png
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy máy chủ tĩnh cục bộ tại thư mục `ex18/`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000/` trên trình duyệt (không cần bước build hay thư viện ngoài).

## Nguồn hình ảnh (Wikimedia Commons)

| Tệp ảnh | Nội dung | Nguồn | Giấy phép |
| --- | --- | --- | --- |
| `images/Diendien.jpg` | Bông điên điển (*Sesbania sesban*) bên bờ kênh | [File:Bông điên điển.jpg](https://commons.wikimedia.org/wiki/File:B%C3%B4ng_%C4%91i%C3%AAn_%C4%91i%E1%BB%83n.jpg) | CC BY-SA 3.0 |

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
