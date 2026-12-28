# CSE122 — Bài tập thực hành HTML5, CSS3 & JavaScript

Repository lưu trữ các bài tập thực hành môn **CSE122** (HTML5 cơ bản, thẻ ngữ nghĩa, JavaScript tương tác và CSS3 hiện đại).

- **Mã sinh viên:** `2551261013`
- **Công nghệ:** HTML5, CSS3 và JavaScript thuần (không sử dụng thư viện hay framework ngoài)

## Danh sách bài tập

| Thư mục | Chủ đề | Kỹ thuật trọng tâm | Hình ảnh |
| --- | --- | --- | --- |
| [ex01](ex01/index.html) | Bài thơ “Bốn mùa” | Định dạng văn bản, màu nền/chữ, đường kẻ `<hr>` | — |
| [ex02](ex02/index.html) | “Bất đáo Trường Thành phi hảo hán” | Nền chuyển sắc (`linear-gradient`), ảnh nổi `float: right` kèm clearfix | `images/greatwall.jpg` |
| [ex03](ex03/index.html) | Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới | Nền chuyển sắc biển, hộp Sapo, chữ cái đầu rơi (`::first-letter`), ảnh `float: right` | `images/vinh-ha-long.jpg` |
| [ex04](ex04/index.html) | Đà Nẵng – Thành phố đáng sống | Tiêu đề 2 dòng (`<h1>` + `<span>`), banner `object-fit: cover`, Drop Cap đỏ, thanh tiêu đề phụ căn phải | `images/da-nang.jpg` |
| [ex05](ex05/index.html) | Công ty Hoa tươi Nhân Ái | Bố cục 2 cột CSS Grid (`220px 1fr`), danh sách `<ul>` kiểu `square` và `circle` | `images/Rose.gif` |
| [ex06](ex06/index.html) | Bảng danh sách “Các món ngon Hà Nội” | Bảng ngữ nghĩa (`<table>`, `<thead>`, `<tbody>`), `border-collapse`, tô màu dòng xen kẽ (`:nth-child(even)`) | `images/Bat.gif` |
| [ex07](ex07/index.html) | Chương trình khuyến mãi dầu gội Double Rich | Dải tiêu đề kép (`<header>` + `.dai-phu`), CSS Grid 2 cột có vạch phân cách dọc (`1fr 1px 1fr`), ảnh nổi góc phải | `images/DoubleRich.jpg` |
| [ex08](ex08/index.html) | Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” | Bố cục Sidebar Menu + Nội dung chính (`210px 1fr`), liên kết neo nội bộ (`#tinh-yeu`, `#top`), `scroll-behavior: smooth`, lưới bài viết kèm ảnh | 7 ảnh trong `images/` |
| [ex09](ex09/index.html) | Trang Hồ sơ cá nhân trực tuyến (CV Online) | Thẻ CV 2 cột (`280px 1fr`), Avatar chữ tròn Flexbox (`border-radius: 50%`), thẻ kỹ năng dạng viên thuốc (`border-radius: 999px`) | — |
| [ex10](ex10/index.html) | Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) | Biểu mẫu `<form>`, `<label for>`, các kiểu `<input>` (`text`, `email`, `tel`, `checkbox`), `<select>`, `<textarea>`, nút `submit`/`reset` | — |
| [ex11](ex11/index.html) | Thư viện ảnh danh thắng Việt Nam | Cặp thẻ `<figure>` / `<figcaption>`, lưới 3 cột (`repeat(3, 1fr)`), đồng bộ chiều cao ảnh (`height: 170px; object-fit: cover`), giao diện nền tối, responsive `@media` | 6 ảnh trong `images/` |
| [ex12](ex12/index.html) | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | Biểu mẫu JavaScript (`Date`), tính thứ trong tuần, kiểm tra ngày hợp lệ, hiển thị lịch tờ 4 dòng kèm lời chào theo giờ | `images/Nen.gif` |
| [ex13](ex13/index.html) | Đồng hồ số điện tử thời gian thực (`setInterval`) | Cập nhật giờ/phút/giây bằng `setInterval`, tách chữ số (`Math.floor(n/10)`, `n%10`), dấu hai chấm nhấp nháy, lời chào theo buổi | 11 ảnh GIF trong `images/` |
| [ex14](ex14/index.html) | Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | Kết xuất thẻ động từ mảng đối tượng JS (`createElement`, `DocumentFragment`), dải tiêu đề `#2E7D32`/`#FFEB3B`, lưới 3 cột `repeat(3, 1fr)` | 6 ảnh trong `images/` |
| [ex15](ex15/index.html) | Ứng dụng Máy tính bỏ túi đơn giản (Calculator) | Lưới bàn phím CSS Grid 4 cột (`repeat(4, 1fr)`), màn hình số monospace, hỗ trợ bấm nút & bàn phím, phân tích biểu thức an toàn không dùng `eval()` | — |
| [ex16](ex16/index.html) | Ứng dụng Quản lý danh sách việc cần làm (Todo List) | Thêm, hoàn thành, xoá công việc; cập nhật số việc còn lại; thao tác DOM bằng JavaScript | `images/preview.png` |
| [ex17](ex17/index.html) | Kiểm tra dữ liệu biểu mẫu đăng ký | Kiểm tra họ tên, email hỗ trợ tên miền Unicode, mật khẩu và xác nhận; vùng thông báo có `aria-live` và `aria-atomic` | `images/preview.png` |
| [ex18](ex18/index.html) | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | HTML5 ngữ nghĩa, CSS Grid, Multi-column, responsive và dark mode | `images/preview.png`, `images/Diendien.jpg` |
| [ex19](ex19/index.html) | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | HTML5 ngữ nghĩa, bố cục CSS Grid 2 cột, tiêu đề đổ bóng kép, khung nội dung viền nét đứt, responsive và dark mode | `images/preview.png`, `images/muine.jpg` |
| [ex20](ex20/index.html) | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | 13 hiệu ứng ảnh với CSS `filter`, `transform`, `mask-image` và SVG Filter; điều khiển bằng JavaScript, responsive và dark mode | `images/preview.png` |
| [ex21](ex21/index.html) | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | Bố cục `banner`, `menu`, `main`, `qc` bằng `grid-template-areas`; responsive 3 cột, 2 cột và 1 cột | 4 ảnh trong `images/` |
| [ex22](ex22/index.html) | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JavaScript | Biến CSS cho hai giao diện, công tắc truy cập được, ghi nhớ lựa chọn bằng `localStorage` và mặc định theo giao diện hệ thống | `images/preview.png` |
| [ex23](ex23/index.html) | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom | Lưới ảnh CSS Grid 3 cột, phóng to ảnh khi rê chuột hoặc focus bàn phím, lớp phủ chú thích chuyển sắc và responsive | 6 ảnh danh thắng và `images/preview.png` |
| [ex24](ex24/index.html) | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) | CSS Grid 3 cột cho các gói dịch vụ, Flexbox căn đều chiều cao thẻ và nút, làm nổi bật gói Pro, responsive và dark mode | `images/preview.png` |
| [ex25](ex25/index.html) | Trang du lịch với Navbar & Grid (Bootstrap 6) | Navbar dạng Drawer, khối Hero và lưới 3 thẻ điểm đến bằng hệ thống Grid, ảnh đồng chiều cao, responsive và dark mode | 3 ảnh điểm đến và `images/preview.png` |
| [ex26](ex26/index.html) | Form đăng ký CLB Lập trình Web với Bootstrap 6 | Biểu mẫu responsive, kiểm tra hợp lệ HTML5, nhóm radio kỹ năng, thông báo kết quả và nút nhập lại | `images/preview.png` |
| [ex27](ex27/index.html) | Trang sản phẩm du lịch với Card, Modal & Accordion | Thẻ địa danh responsive bằng Bootstrap, hộp thoại gốc `<dialog>` cập nhật nội dung theo thẻ được chọn và FAQ dùng `<details>` | 3 ảnh địa danh và `images/preview.png` |
| [ex28](ex28/index.html) | Trình chiếu ảnh Carousel & Tabs (Bootstrap 6) | Carousel ảnh du lịch, Nav Pills và Tab Content, accessibility với ARIA, responsive và dark mode | 3 ảnh danh thắng và `images/preview.png` |
| [ex29](ex29/index.html) | Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6) | Bảng điểm có huy hiệu trạng thái, phân trang tương tác 3 trang, bảng responsive và accessibility với ARIA | `images/preview.png` |
| [ex30](ex30/index.html) | Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6) | Dashboard với sidebar, KPI, thanh tiến độ và danh sách tiến độ theo chương; responsive và dark mode | `images/preview.png` |

## Cấu trúc thư mục

```text
cse122-2551261013/
├── README.md
├── package.json
├── ex01/ … ex15/ (mỗi bài gồm index.html và css/style.css; bài có JS/ảnh có js/ và images/)
├── ex16/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   ├── images/preview.png
│   └── js/script.js
├── ex17/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   ├── images/preview.png
│   └── js/script.js
├── ex18/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/ (Diendien.jpg, preview.png)
├── ex19/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/ (muine.jpg, preview.png)
├── ex20/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   ├── images/ (preview.png và ảnh demo)
│   └── js/script.js
├── ex21/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/ (LogoTT.gif, Nen_banner.jpg, Qcao01.gif, Qcao02.gif, preview.png)
├── ex22/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   ├── images/preview.png
│   └── js/script.js
├── ex23/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/ (6 ảnh danh thắng và preview.png)
├── ex24/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/preview.png
├── ex25/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/ (3 ảnh điểm đến và preview.png)
├── ex26/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   ├── images/preview.png
│   └── js/script.js
├── ex27/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/ (3 ảnh địa danh và preview.png)
├── ex28/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/ (3 ảnh danh thắng và preview.png)
├── ex29/
│   ├── index.html
│   ├── README.md
│   ├── css/style.css
│   └── images/preview.png
└── ex30/
    ├── index.html
    ├── README.md
    ├── css/style.css
    └── images/preview.png
```

## Cách xem bài làm

Các bài tập dùng HTML/CSS/JS tĩnh với đường dẫn tương đối, không cần bước build:

1. Clone repository về máy:
   ```bash
   git clone https://github.com/duglong123/cse122-2551261013.git
   ```
2. Chạy `npm start` (cần Python trong PATH), rồi mở `http://localhost:8000/ex30/` hoặc thư mục bài tập cần xem. Bạn cũng có thể mở trực tiếp `exNN/index.html` hoặc dùng tiện ích **Live Server**.

## Quy chuẩn tổ chức bài làm

- Mỗi bài nằm trong một thư mục `exNN` riêng biệt (`ex01`–`ex30` trong phạm vi README này).
- Toàn bộ CSS tách riêng tại `css/style.css` và liên kết bằng `<link rel="stylesheet" href="css/style.css">`.
- Các bài có tương tác JavaScript tách riêng tại `js/script.js`.
- Mọi tài nguyên ảnh đặt trong `images/` và tham chiếu bằng đường dẫn tương đối.

## Tác giả

- **Họ và tên:** Nông Tiến Dũng
- **Mã sinh viên:** `2551261013`
- **Email:** [duglong434@gmail.com](mailto:duglong434@gmail.com)
- **GitHub:** [https://github.com/duglong123](https://github.com/duglong123)
