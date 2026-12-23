# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (Todo List)

Ứng dụng danh sách việc cần làm xây dựng bằng HTML5, CSS và JavaScript thuần: thêm việc mới, bật/tắt trạng thái hoàn thành, xoá việc và tự động đếm số việc chưa hoàn thành.

## Giao diện hoàn thiện

![Preview ex16](images/preview.png)

## Kỹ thuật áp dụng

- **HTML5 ngữ nghĩa & Accessibility:** Đặt `<header class="app-header">`, `<main class="app-body">` và `<footer class="chan-trang">` là các phần tử anh em bên trong `<article class="ung-dung">` (không lồng `<header>` trong `<main>`), kết hợp `aria-labelledby` / `aria-describedby`; `<label for="todo-input">` khớp với `id` ô nhập; ô vuông `.o-kiem` là `<button role="checkbox" aria-checked>`, nút xoá có `aria-label` nêu tên việc; dòng thống kê dùng `role="status"` + `aria-live="polite"`.
- **Quản lý trạng thái bằng mảng:** `js/script.js` giữ mảng `tasks` (`id`, `name`, `done`); mỗi thao tác thêm / đổi trạng thái / xoá cập nhật mảng rồi vẽ lại danh sách bằng DOM API, tên việc gán bằng `textContent` (không chèn HTML) và dòng thống kê "Còn X việc chưa hoàn thành" luôn được cập nhật.
- **Form & sự kiện:** Dùng `<form>` + sự kiện `submit` để hỗ trợ cả nút "Thêm" lẫn phím Enter, bỏ qua tên rỗng, xoá trắng ô nhập sau khi thêm; uỷ quyền sự kiện `click` trên `<ul>` để bật/tắt `li.done` khi bấm vào dòng hoặc ô vuông và xoá khi bấm "Xoá".
- **CSS theo đặc tả:** Khung `.ung-dung` rộng 600px, bo góc 12px, `overflow: hidden`, `box-shadow: 0 14px 34px rgba(0, 0, 0, 0.1)`; tiêu đề nền `#6d28d9` (`padding: 18px 24px`); mỗi `li` viền dưới `1px dashed #ede9fe`; `li.done` tô ô vuông `#6d28d9`, chữ `line-through` màu `#9ca3af`; nút xoá `#fde2e2` / `#b91c1c`, `border-radius: 6px`, `padding: 5px 12px`; toàn bộ màu khai báo bằng biến CSS `:root`.
- **Dark mode & Responsive:** Hỗ trợ `color-scheme: light dark` với `@media (prefers-color-scheme: dark)` có độ tương phản tốt, `@media (max-width: 900px)`, `@media (max-width: 600px)` và `@media (prefers-reduced-motion: reduce)`.

## Cấu trúc thư mục

```text
ex16/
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

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy máy chủ tĩnh cục bộ tại thư mục `ex16/`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`. Không cần bước build hay thư viện ngoài; giao diện không dùng ảnh ngoài (chỉ có `images/preview.png` minh hoạ cho README).

## Tác giả

- **Họ tên:** Nông Tiến Dũng
- **MSSV:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
