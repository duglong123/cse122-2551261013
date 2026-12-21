# Bài 13: Đồng hồ số điện tử thời gian thực (`setInterval`)

Trang hiển thị đồng hồ số điện tử LED 7 thanh theo định dạng `hh:mm:ss` cập nhật mỗi giây bằng `setInterval`, sử dụng các tệp ảnh GIF (`00.gif`–`09.gif` và `haicham.gif` nhấp nháy) kết hợp lời chào theo giờ hệ thống.

## Giao diện hoàn thiện

<div align="center">
  <img src="../Reference/ex13.png" alt="Giao diện hoàn thiện Bài 13 - Đồng hồ số điện tử thời gian thực" width="100%">
</div>

## Kỹ thuật áp dụng

- **JavaScript & `setInterval`:** Hàm `capNhat()` lấy thời gian thực từ `new Date()`, tách chữ số hàng chục bằng `Math.floor(n / 10)` và hàng đơn vị bằng `n % 10` để ánh xạ sang `images/00.gif`–`images/09.gif`, sau đó lặp mỗi giây bằng `setInterval(capNhat, 1000)`.
- **Dấu hai chấm nhấp nháy:** Hai ảnh `images/haicham.gif` bật/tắt class `.is-dim` theo giây chẵn/lẻ (tôn trọng `@media (prefers-reduced-motion: reduce)`).
- **Lời chào theo giờ hệ thống:** Tự động hiển thị “Chào buổi sáng” (trước 12h), “Chào buổi chiều” (12h–17h) hoặc “Chào buổi tối” (từ 18h trở đi).
- **HTML5 ngữ nghĩa & Accessibility:** Sử dụng `<main>`, `<header>`, `<section>` với `aria-labelledby`/`aria-describedby`, vùng `role="timer"` (`aria-live="off"` để tránh spam screen reader mỗi giây), text ẩn `.visually-hidden` và `alt` cập nhật động cho chữ số.
- **CSS & Responsive:** Biến CSS `:root`, khung đồng hồ nền `#000000`, flexbox căn giữa, co giãn kích thước chữ số trên tablet (`@media (max-width: 900px)`) và mobile (`@media (max-width: 600px)`).

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 00.gif … 09.gif
│   └── haicham.gif
└── js/
    └── script.js
```

## Cách xem bài làm

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** (không cần bước build hay thư viện ngoài).

## Nguồn hình ảnh (Wikimedia Commons)

Toàn bộ ảnh chữ số LED (`00.gif`–`09.gif`) được tải từ bộ ảnh **Public domain** của tác giả Anakin trên Wikimedia Commons, cắt bỏ dấu chấm thập phân bên phải, tô màu đỏ LED trên nền `#000000` và lưu sang định dạng GIF89a. Tệp `haicham.gif` được tạo từ chính dấu chấm tròn cắt ra từ `File:LED digit 7 with dot.png` ghép dọc hai chấm đồng bộ kích thước.

| Tệp ảnh | Nguồn gốc | Giấy phép |
| --- | --- | --- |
| `images/00.gif` | [File:LED digit 0 with dot.png](https://commons.wikimedia.org/wiki/File:LED_digit_0_with_dot.png) | Public domain |
| `images/01.gif` | [File:LED digit 1 with dot.png](https://commons.wikimedia.org/wiki/File:LED_digit_1_with_dot.png) | Public domain |
| `images/02.gif` | [File:LED digit 2 with dot.png](https://commons.wikimedia.org/wiki/File:LED_digit_2_with_dot.png) | Public domain |
| `images/03.gif` | [File:LED digit 3 with dot.png](https://commons.wikimedia.org/wiki/File:LED_digit_3_with_dot.png) | Public domain |
| `images/04.gif` | [File:LED digit 4 with dot.png](https://commons.wikimedia.org/wiki/File:LED_digit_4_with_dot.png) | Public domain |
| `images/05.gif` | [File:LED digit 5 with dot.png](https://commons.wikimedia.org/wiki/File:LED_digit_5_with_dot.png) | Public domain |
| `images/06.gif` | [File:LED digit 6 with dot.png](https://commons.wikimedia.org/wiki/File:LED_digit_6_with_dot.png) | Public domain |
| `images/07.gif` | [File:LED digit 7 with dot.png](https://commons.wikimedia.org/wiki/File:LED_digit_7_with_dot.png) | Public domain |
| `images/08.gif` | [File:LED digit 8 with dot.png](https://commons.wikimedia.org/wiki/File:LED_digit_8_with_dot.png) | Public domain |
| `images/09.gif` | [File:LED digit 9 with dot.png](https://commons.wikimedia.org/wiki/File:LED_digit_9_with_dot.png) | Public domain |
| `images/haicham.gif` | Ghép dọc dấu chấm từ [File:LED digit 7 with dot.png](https://commons.wikimedia.org/wiki/File:LED_digit_7_with_dot.png) | Public domain |
