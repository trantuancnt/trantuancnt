# Thiệp vu quy Thu Hoài - Trần Tuấn

Trang thiệp cưới tĩnh, chỉ HTML, CSS và JavaScript. Mở `index.html` trên điện thoại hoặc máy tính, hoặc đưa cả thư mục lên Vercel rồi gửi link.

## Đưa lên Vercel

Gói Hobby của Vercel là miễn phí. Địa chỉ dạng `ten-project.vercel.app` cũng miễn phí. Gắn một tên miền bạn đã mua thì Vercel không thu thêm phí gắn. Mua tên miền mới (`.com`, `.vn`…) thì trả tiền hằng năm cho nơi bán tên miền.

1. Mở [vercel.com/new](https://vercel.com/new), chọn **Import Git Repository**, rồi chọn repo `trantuancnt/trantuancnt`.
2. Framework Preset để **Other**. Để trống Build Command và Output Directory.
3. Production Branch: thiệp đang ở nhánh `cursor/thiep-cuoi-thu-hoai-434b`, chưa nằm trên `main`. Muốn khách xem bản này và mỗi lần push nhánh đó là trang tự cập nhật, hãy chọn đúng nhánh đó. Sau khi merge vào `main`, đổi Production Branch thành `main`.
4. Bấm **Deploy**.

Từ đó, push lên đúng nhánh production là Vercel tự build lại trang. Push nhánh khác chỉ tạo một link xem trước, không đè trang khách đang mở.

Tông thiệp lấy từ thiệp giấy: nền kem, viền hồng, chữ đỏ rượu, chỉ vàng và hoa.

## Ảnh

Bỏ file vào thư mục `images/`. Đúng số trên ô:

| File | Vị trí |
| --- | --- |
| `1.jpg` | Ảnh bìa, màn mở thiệp |
| `2.jpg` | Ảnh tròn đầu trang sau khi mở |
| `3.jpg` | Cô dâu |
| `4.jpg` | Chú rể |
| `5.jpg` … `12.jpg` | Album |

`.jpeg`, `.png`, `.webp` cũng được. Ô số 3 nhận `images/3.png` nếu không có `3.jpg`.

Khi chưa có ảnh, ô hiện số lớn. Khi đã có ảnh, số nằm ở góc để còn đối chiếu file. Trong `js/app.js`, đặt `showEmptySlots: false` trước khi gửi khách nếu muốn ẩn các ô album 5–12 chưa có ảnh.

## Nhạc

Đặt một file vào `audio/nhac-nen.mp3`. Dùng bài bạn có quyền phát. Khách bấm **Mở thiệp** thì nhạc phát. Nút nốt nhạc góc dưới bật hoặc tắt.

## Link có tên khách

`index.html?khach=Gia%20đình%20bác%20Năm`

Dòng “Kính gửi …” hiện trên bìa và đầu thiệp.

## Sửa lịch, tài khoản, lời chúc

Mở `js/app.js`, khối `CONFIG`:

- `banks`: thêm tài khoản thì mục mừng cưới hiện ra. `qr` là đường dẫn ảnh mã QR, ví dụ `images/qr-co-dau.jpg`.
- `wishFormUrl`: dán link Google Form (https) nếu muốn nhận lời chúc từ mọi khách. Để trống thì lời chúc chỉ lưu trên trình duyệt đang mở, không gửi về máy bạn.

Địa chỉ, câu chữ và giờ nằm trong `index.html`.

## Bản đồ

Ghim hiện tại là vị trí gần đúng của thôn Đoàn Kết, xã Ea M'Droh, chưa phải cổng nhà. Nút **Chỉ đường** mở Google Maps theo địa chỉ trên thiệp. Khi có link Google Maps đúng nhà, thay `href` của nút đó trong `index.html`.
