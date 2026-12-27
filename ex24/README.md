# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Trang bảng giá khoá học gồm 3 gói dịch vụ (**Starter**, **Pro**, **Team**) xây dựng bằng HTML5 ngữ nghĩa và CSS thuần (không dùng Bootstrap), sử dụng CSS Grid 3 cột và Flexbox để căn đều chiều cao thẻ cùng hàng nút ở đáy.

## Giao diện hoàn thiện

![Preview ex24](images/preview.png)

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Đặt `<header>` và `<main>` là hai thẻ ngang hàng bên trong `.pricing-wrapper` (không đặt `<header>` bên trong `<main>`), kết hợp `<section>`, 3 thẻ `<article class="plan">` với `aria-labelledby` / `aria-describedby`, `aria-label` rõ ràng cho từng nút hành động và `:focus-visible`.
- **CSS Grid & làm nổi bật gói phổ biến:** Lưới 3 cột `grid-template-columns: repeat(3, 1fr)`; gói giữa `.plan.hot` (**Pro**) nổi bật với viền `2px solid #4f46e5`, nâng cao bằng `transform: translateY(-10px)`, đổ bóng `0 18px 40px rgba(79, 70, 229, 0.22)` và nút nền `#4f46e5` chữ trắng. Nội dung gói Pro cập nhật **Bootstrap 6** theo đề mới ngày 10/12/2026.
- **Flexbox căn đều đáy:** Mỗi thẻ `.plan` dùng `display: flex; flex-direction: column;`, danh sách quyền lợi `.plan-features` đặt `flex: 1;` giúp cả ba nút luôn thẳng hàng ở đáy dù số lượng dòng quyền lợi khác nhau.
- **Chế độ tối & Responsive:** Hỗ trợ `color-scheme: light dark` và `@media (prefers-color-scheme: dark)` tương phản rõ ràng; co giãn theo `@media (max-width: 900px)`, chuyển thành 1 cột và bỏ `translateY` của gói Pro ở `@media (max-width: 768px)`, tinh chỉnh thêm cho `@media (max-width: 600px)` và tôn trọng `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex24/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── preview.png
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy máy chủ tĩnh cục bộ tại thư mục `ex24/`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000/` trên trình duyệt (không cần bước build hay thư viện ngoài). Bài không sử dụng hình ảnh ngoài.

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
