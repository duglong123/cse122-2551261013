# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion

Trang giới thiệu **Danh lam thắng cảnh** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp lưới thẻ địa danh (**Card**), hộp thoại gốc **`<dialog>`** (**Dialog/Modal**) và danh sách câu hỏi thường gặp (**Accordion** dựng trên `<details>`).

## Giao diện hoàn thiện

![Preview ex27](images/preview.png)

## Kỹ thuật áp dụng

- **Bootstrap 6 (CDN dạng module):** Nạp `bootstrap.min.css` trước `css/style.css`; nạp `bootstrap.bundle.min.js` với `type="module"` cùng đoạn `<script type="module">` nội tuyến lắng nghe sự kiện `show.bs.dialog` trên `#md`.
- **Lưới Card đồng chiều cao:** `.row.g-7` kết hợp `sm:col-6 lg:col-4` (1 cột trên điện thoại, 2 cột từ `576px`, 3 cột từ `1024px`); mỗi thẻ `.card.h-100.shadow-sm` dùng `.card-img-top` cao `175px` (`object-fit: cover`), `.card-body` dạng Flexbox dọc giữ nút `.btn-solid.theme-danger.mt-auto.w-100` thẳng hàng ở đáy.
- **Accordion gốc HTML5 (`<details name="ac">`):** Đặt trong `div.accordion.theme-primary.shadow-sm#ac` với 2 mục dùng chung `name="ac"` (mục đầu có thuộc tính `open`) để mở mục này thì mục kia tự đóng mà không cần JavaScript.
- **Hộp thoại `<dialog class="dialog" id="md">`:** Mở qua `data-bs-toggle="dialog"` và `data-bs-target="#md"`; sự kiện `show.bs.dialog` đọc `event.relatedTarget.dataset.title` và `event.relatedTarget.dataset.info` để cập nhật `#mdTitle` và `#mdBody` bằng `textContent`.
- **HTML5 ngữ nghĩa & Accessibility:** `<header>` và `<main>` là hai vùng ngang hàng bên trong `.container` (không đặt `<header>` bên trong `<main>`); mọi ảnh có `width`/`height` đúng kích thước gốc, `loading="lazy"`, `decoding="async"` và `alt` sát nội dung ảnh thật.
- **Dark mode & Responsive:** Hỗ trợ `color-scheme: light dark` và `@media (prefers-color-scheme: dark)` tương phản rõ ràng; tinh chỉnh trên `@media (max-width: 900px)`, `@media (max-width: 600px)` và tôn trọng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── preview.png
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web (cần kết nối Internet để tải Bootstrap 6 CDN) hoặc chạy máy chủ tĩnh cục bộ tại thư mục `ex27/`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000/` trên trình duyệt.

## Nguồn hình ảnh (Wikimedia Commons)

| Tệp ảnh | Địa danh | Kích thước | Nguồn | Giấy phép |
| --- | --- | --- | --- | --- |
| `images/2-son-doong.jpg` | Hang Sơn Đoòng | 960×1218 | [File:Son Doong Cave 5.jpg](https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_5.jpg) | CC BY-SA 2.0 |
| `images/5-mekong.jpg` | Đồng bằng sông Cửu Long | 960×450 | [File:Can Tho-2 (41782252225).jpg](https://commons.wikimedia.org/wiki/File:Can_Tho-2_(41782252225).jpg) | CC BY 2.0 |
| `images/6-phong-nha.jpg` | Động Phong Nha | 960×720 | [File:PhongNhaCave2.jpg](https://commons.wikimedia.org/wiki/File:PhongNhaCave2.jpg) | CC BY-SA 3.0 |

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
