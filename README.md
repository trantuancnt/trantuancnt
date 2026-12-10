# Thiệp vu quy Thu Hoài - Trần Tuấn

Trang thiệp cưới tĩnh, chỉ HTML, CSS và JavaScript. Mở `index.html` trên điện thoại hoặc máy tính, hoặc đưa cả thư mục lên Vercel rồi gửi link.

## Đưa lên Vercel

Gói Hobby của Vercel là miễn phí. Địa chỉ dạng `ten-project.vercel.app` cũng miễn phí. Gắn một tên miền bạn đã mua thì Vercel không thu thêm phí gắn. Mua tên miền mới (`.com`, `.vn`…) thì trả tiền hằng năm cho nơi bán tên miền.

1. Mở [vercel.com/new](https://vercel.com/new), chọn **Import Git Repository**, rồi chọn repo `trantuancnt/trantuancnt`.
2. Framework Preset để **Other**. Để trống Build Command và Output Directory.
3. Giữ nhánh `main` và bấm **Deploy**. Thiệp nằm trên `main`.

Vercel lấy nhánh `main` làm bản khách xem. Mỗi lần `main` có commit mới, trang tự cập nhật. Nếu project đã tạo mà Production Branch đang trỏ nhánh khác, vào **Settings → Environments → Production → Branch Tracking**, đổi lại `main`, rồi bấm **Save**.

Bìa là thẻ giấy kem: tên viết tay, dấu sáp và nút mở thiệp. Bên trong là lời mời, ảnh, lịch và album.

## Ảnh

Bỏ file vào thư mục `images/`. Đúng số trên ô:

| File | Vị trí |
| --- | --- |
| `1.jpg` | Ảnh lớn trong phong bì và ảnh đầu trang |
| `2.jpg` | Ảnh nhỏ trong phong bì, lịch và ảnh cuối |
| `3.jpg` | Cô dâu |
| `4.jpg` | Chú rể |
| `5.jpg` … `12.jpg` | Album |

`.jpeg`, `.png`, `.webp` cũng được. Ô số 3 nhận `images/3.png` nếu không có `3.jpg`.

Khi chưa có ảnh, ô hiện số. Khi đã có ảnh, số được giấu. Trong `js/app.js`, đặt `showEmptySlots: false` trước khi gửi khách nếu muốn ẩn các ô album 5–12 chưa có ảnh.

## Nhạc

Nhạc nền là *Canon in D Major* của Kevin MacLeod, file `audio/nhac-nen.mp3`, giấy phép CC BY 4.0. Chân trang có dòng ghi nguồn. Khách bấm **Mở thiệp mời** thì nhạc phát. Nút nốt nhạc góc dưới bật hoặc tắt.

## Link có tên khách

`index.html?khach=Gia%20đình%20bác%20Năm`

Dòng chữ viết tay “Quý vị & Gia đình” đổi thành tên khách.

## Sửa lịch, tài khoản, lời chúc

Mở `js/app.js`, khối `CONFIG`:

- `banks`: thêm tài khoản thì mục mừng cưới hiện ra. `qr` là đường dẫn ảnh mã QR, ví dụ `images/qr-co-dau.jpg`.
- `wishFormUrl`: dán link Google Form (https) nếu muốn nhận lời chúc từ mọi khách. Để trống thì lời chúc chỉ lưu trên trình duyệt đang mở, không gửi về máy bạn.

Địa chỉ, câu chữ và giờ nằm trong `index.html`.

## Bản đồ

Bản đồ là ảnh `images/ban-do.jpg`, ghim đúng vị trí Google Maps của tư gia nhà gái. Bấm ảnh hoặc nút **Chỉ đường** đều mở link đó. Link cũng nằm ở `mapsUrl` trong `js/app.js`.
