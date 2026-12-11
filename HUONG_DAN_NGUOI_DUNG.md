# Hướng Dẫn Quản Trị & Cập Nhật Website PCCC (Dành Cho Người Dùng)

Tài liệu này dành cho **chủ doanh nghiệp / nhân viên vận hành** muốn tự thay đổi tên công ty, hotline, hình ảnh, sản phẩm, dự án, tin tức và xuất bản lên mạng **mà không cần biết lập trình**.

- **Website đang chạy công khai:** https://ndcongtlu.github.io/DemoWebPCCC/
- **Kho mã nguồn GitHub:** https://github.com/ndcongtlu/DemoWebPCCC

---

## 1. Cấu trúc thư mục cần quan tâm

Bạn chỉ cần làm việc trong **3 thư mục** sau (không cần chạm vào code React trong `src/pages/` hay `src/components/`):

```text
WebPCCC/
├── public/
│   ├── data/        <-- 6 file Excel (.xlsx) chứa toàn bộ danh sách & cấu hình
│   └── images/      <-- Toàn bộ hình ảnh & Logo của website
└── src/
    └── content/     <-- Các file văn bản (.txt) chứa bài viết & thông số chi tiết
        ├── pages/       (Giới thiệu, Cam kết chất lượng)
        ├── services/    (Chi tiết từng dịch vụ PCCC)
        ├── products/    (Mô tả & bảng thông số từng thiết bị)
        ├── projects/    (Chi tiết từng dự án)
        └── news/        (Nội dung từng bài tin tức)
```

---

## 2. Hướng dẫn sửa nội dung bằng 6 file Excel (`public/data/`)

Mở trực tiếp bằng **Microsoft Excel**, **Google Sheets** hoặc **LibreOffice Calc**.

> **Quy tắc vàng khi sửa Excel:**
> 1. **KHÔNG đổi tên các Sheet** và **KHÔNG sửa tên dòng tiêu đề (dòng 1)** vì website đọc dữ liệu theo đúng tên cột.
> 2. Có thể tự do thêm dòng mới ở bên dưới, sửa chữ hoặc xóa dòng cũ.
> 3. Ô có nhiều gạch đầu dòng (cột `diem_noi_bat`): dùng dấu gạch đứng **`|`** để tách từng ý.
>    - Ví dụ: `Có tem kiểm định C07 | Bảo hành 24 tháng | Giao hàng toàn quốc`
> 4. Ô lựa chọn Có/Không (`noi_bat`, `kiem_dinh_c07`): gõ **`Có`** hoặc **`Không`**.
> 5. Sau khi sửa xong nhớ **Lưu (Ctrl + S)** và **đóng hẳn Excel** trước khi đẩy lên Git.

### 2.1. `public/data/cau-hinh-chung.xlsx` — Thông tin công ty, màu sắc, menu, footer
- **Sheet `ThongTin`** (`ma_cau_hinh` | `gia_tri` | `mo_ta`):
  - Chỉ cần sửa cột **`gia_tri`**:
    - `ten_viet_tat`, `ten_day_du`: Tên công ty.
    - `hotline`, `hotline_so`: Số điện thoại gọi nhanh (cột `hotline_so` viết liền không dấu chấm/khoảng trắng).
    - `zalo_so`, `zalo_url`: Số Zalo và link `https://zalo.me/<so_dien_thoai>`.
    - `email`, `gio_lam_viec`, `ma_so_thue`, `giay_phep`.
    - `mau_chinh`, `mau_chinh_dam`, `mau_navy`, `mau_nhan`: Đổi màu chủ đạo toàn website bằng mã màu HEX (mặc định đỏ PCCC `#C8102E`, xanh navy `#0F1E36`).
    - `logo`: Đường dẫn ảnh logo (VD: `/images/logo-pccc.svg` hoặc `/images/logo-moi.png`).
    - `map_embed_url`: Link nhúng Google Maps ở trang Liên hệ.
- **Sheet `ChiNhanh`**: Thêm/sửa trụ sở, chi nhánh (`ten_chi_nhanh`, `dia_chi`, `dien_thoai`, `email`).
- **Sheet `Menu`**: Các mục trên thanh điều hướng.
- **Sheet `LienKetFooter`**: Các đường dẫn ở chân trang (`nhom`: điền `nhanh` hoặc `chinh_sach`).

### 2.2. `public/data/trang-chu.xlsx` — Nội dung trang chủ
- **`BannerSlide`**: Ảnh trượt đầu trang chủ (thêm dòng để thêm slide mới).
- **`CamKet`**: 4 ô cam kết dưới banner.
- **`ThongKe`**: 4 con số năng lực nổi bật (VD: `14+`, `680+`, `100%`, `24/7`).
- **`GioiThieuNgan`**: Phần giới thiệu công ty trên trang chủ.
- **`QuyTrinh`**: 6 bước triển khai dự án PCCC.
- **`LyDoChon`**: 4 lý do khách hàng chọn công ty.
- **`DoiTac`**: Danh sách thương hiệu/tiêu chuẩn đối tác.
- **`KhuVucCTA`**: Khung kêu gọi tư vấn cuối trang chủ.

### 2.3. `public/data/san-pham.xlsx` — Danh mục & Thiết bị PCCC
- **Sheet `DanhMuc`**: `id` | `ten_danh_muc` | `ten_ngan` | `mo_ta` | `hinh_anh`.
- **Sheet `SanPham`**:
  - `slug`: Tên đường dẫn không dấu, nối bằng dấu `-` (VD: `binh-bot-abc-4kg`), không trùng nhau.
  - `danh_muc_id`: Phải khớp với cột `id` ở Sheet `DanhMuc`.
  - `gia`: Ghi giá cụ thể (VD: `380.000 đ`) hoặc `Liên hệ báo giá`.
  - `noi_bat`: Điền `Có` để hiện ra Trang chủ.
  - `kiem_dinh_c07`: Điền `Có` để hiện huy hiệu kiểm định C07.
  - `hinh_anh`: Đường dẫn ảnh trong `public/images/` (VD: `/images/cat-binh-tu-pccc.jpg`).
  - `file_txt`: Đường dẫn file `.txt` mô tả chi tiết trong `src/content/` (VD: `products/binh-chua-chay-bot-abc-mfzl8.txt`).

### 2.4. `public/data/dich-vu.xlsx`, `du-an.xlsx`, `tin-tuc.xlsx`
- Tương tự file sản phẩm: mỗi dòng là 1 dịch vụ / 1 dự án / 1 bài viết, trỏ ảnh ở cột `hinh_anh` và nội dung chi tiết ở cột `file_txt`.
- Riêng cột `ngay_dang` trong `tin-tuc.xlsx` nhập theo dạng `YYYY-MM-DD` (VD: `2026-12-15`) để web tự đổi thành `15/12/2026`.

---

## 3. Hướng dẫn đổi hình ảnh & Logo (`public/images/`)

1. Chép ảnh mới (`.jpg`, `.png`, `.webp`, `.svg`) vào thư mục `public/images/`.
   - Nên đặt tên file **không dấu, không khoảng trắng** (VD: `may-bom-pccc-55kw.jpg`).
   - Nên nén ảnh nhẹ dưới `500 KB` để web tải nhanh trên điện thoại.
2. Mở file Excel tương ứng, điền `/images/ten-anh-moi.jpg` vào cột `hinh_anh` (hoặc ô `logo` trong `cau-hinh-chung.xlsx`).
   - *Mẹo nhanh:* Nếu muốn thay ảnh cũ mà không cần mở Excel, chỉ cần chép ảnh mới vào `public/images/` đặt **trùng tên** file ảnh cũ (VD: `hero-1.jpg`, `about-company.jpg`).

---

## 4. Hướng dẫn viết/sửa bài viết chi tiết bằng file `.txt` (`src/content/`)

Mở bằng **Notepad** (lưu chuẩn **UTF-8**) và dùng 5 ký hiệu siêu đơn giản sau:

```text
# Tiêu đề lớn của bài viết

Đoạn văn bản bình thường viết liền trên 1 dòng. Cách dòng trắng để sang đoạn mới.

## Tiêu đề mục con

- Gạch đầu dòng ý thứ nhất
- Gạch đầu dòng ý thứ hai

[THÔNG SỐ]
Mã sản phẩm: AP-01
Xuất xứ: Việt Nam
Bảo hành: 24 tháng

> Dòng bắt đầu bằng dấu > sẽ hiển thị thành khung ghi chú nổi bật!
```

---

## 5. Cách xem thử trên máy & xuất bản lên Web công khai

### Xem thử trước trên máy tính
Mở **PowerShell** tại thư mục `d:\WebPCCC` và chạy:
```powershell
npm run dev
```
Sau đó mở trình duyệt vào địa chỉ `http://127.0.0.1:5173/`.

### Đẩy bản cập nhật lên Website công khai (GitHub Pages)
Sau khi sửa xong Excel / ảnh / `.txt` và đóng Excel, mở PowerShell tại `d:\WebPCCC` chạy 3 lệnh:
```powershell
git add .
git commit -m "Cap nhat noi dung website"
git push
```
Đợi khoảng **30 giây**, GitHub Actions sẽ tự động build lại và cập nhật trang https://ndcongtlu.github.io/DemoWebPCCC/. Khi vào lại trang, nhấn **`Ctrl + F5`** để xóa cache trình duyệt và thấy nội dung mới.

---

## 6. Gắn tên miền riêng (`.vn` / `.com`) — tùy chọn

1. Mua tên miền tại nhà cung cấp (PA Việt Nam, Mắt Bão, Nhân Hòa, Cloudflare...).
2. Trỏ DNS tên miền về GitHub Pages:
   - 4 bản ghi `A` cho `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 bản ghi `CNAME` cho `www` trỏ về `ndcongtlu.github.io`
3. Vào repo GitHub → **Settings → Pages → Custom domain** → nhập tên miền của bạn → tick **Enforce HTTPS**.

---

## 7. Xử lý nhanh các lỗi thường gặp

| Hiện tượng | Nguyên nhân & Cách khắc phục |
| :--- | :--- |
| Push xong vẫn thấy dữ liệu cũ | Nhấn **`Ctrl + F5`** (hoặc mở tab ẩn danh) sau khi đợi ~30 giây để GitHub Actions chạy xong. |
| Ảnh bị vỡ không hiện | Kiểm tra tên file trong `public/images/` khớp 100% (kể cả chữ hoa/thường và đuôi `.jpg`/`.png`) với cột `hinh_anh` trong Excel. |
| Bài viết chi tiết báo không tìm thấy | Kiểm tra đường dẫn cột `file_txt` (VD: `products/ten-file.txt`) khớp chính xác với tên file trong `src/content/`. |
| Lỗi khi đang mở Excel rồi chạy `git` | Đóng Microsoft Excel trước khi chạy `git add` / `git commit` để tránh file khóa tạm `~$*.xlsx`. |
| Mở file `.txt` bị lỗi dấu tiếng Việt | Mở bằng Notepad → **File → Save As** → chọn Encoding là **UTF-8** (không chọn ANSI). |
