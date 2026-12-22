# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

Máy tính bỏ túi hoạt động thực tế, xây dựng bằng HTML5, CSS Grid và JavaScript thuần: nhập biểu thức bằng nút bấm hoặc bàn phím, hiển thị biểu thức và kết quả trên màn hình xanh rêu, tính toán an toàn không dùng `eval()`.

## Giao diện hoàn thiện

![Preview ex15](../Reference/ex15.png)

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Đặt `<header>` và `<main>` là hai phần tử anh em (không lồng `<header>` trong `<main>`), kết hợp `<section>` với `aria-labelledby` / `aria-describedby`; màn hình dùng `role="group"` và vùng kết quả `role="status"` + `aria-live="polite"`; các nút ký hiệu có `aria-label` tiếng Việt (Cộng, Trừ, Nhân, Chia…), `:focus-visible` rõ ràng.
- **CSS Grid bàn phím:** `grid-template-columns: repeat(4, 1fr)` tạo lưới 4 cột × 5 hàng, nút `0` dùng `grid-column: span 2`; vỏ máy `.maytinh` rộng 320px, nền `#111827`, bo góc 16px, đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`; màn hình `.man-hinh` (`#022c22` / `#4ade80`, monospace, căn phải) gồm `.phep-tinh` và `.ket-qua` cỡ 34px.
- **Màu nút theo đặc tả:** số và dấu `.` `#25313f`, phép tính `+ − × ÷ % ( )` `#0d6efd`, `C` `#dc2626`, `=` `#16a34a`; toàn bộ khai báo qua biến CSS `:root`.
- **JavaScript an toàn:** `js/script.js` lắng nghe sự kiện `click` (uỷ quyền sự kiện trên `.keypad`) và `keydown` (0–9, `+ - * /`, `%`, `( )`, `Enter`/`=`, `Backspace`, `Esc`); biểu thức được tách token và tính bằng bộ phân tích đệ quy (đúng thứ tự ưu tiên, dấu ngoặc, `%`, số âm), bắt lỗi chia cho 0, không dùng `eval()`.
- **Dark mode & Responsive:** Hỗ trợ `color-scheme: light dark` với `@media (prefers-color-scheme: dark)` (giữ nguyên vỏ máy tối theo đề), `@media (max-width: 900px)`, `@media (max-width: 600px)` và `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex15/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── preview.png
└── js/
    └── script.js
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy máy chủ tĩnh cục bộ tại thư mục `ex15/`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`. Không cần bước build hay thư viện ngoài; giao diện không dùng ảnh ngoài (chỉ có `images/preview.png` minh hoạ cho README).

## Tác giả

- **Họ tên:** Nông Tiến Dũng
- **MSSV:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
