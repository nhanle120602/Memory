# Hồi Ký Cuộc Đời — Life Story / Memoir App

Ứng dụng web giúp bạn ghi lại những mảnh ký ức rời rạc (hoặc trả lời các câu hỏi gợi ý sâu sắc), tự động sắp xếp theo năm tháng thành một **"cuốn sách cuộc đời"** đẹp mắt, có thể lưu giữ lâu dài hoặc chia sẻ cho gia đình và bạn bè cùng đọc.

## Tính năng chính

1. **Ghi lại ký ức rời rạc & Đính kèm ảnh**
   - Thêm, chỉnh sửa, xóa từng mảnh ký ức với tiêu đề, năm, tháng, ghi chú thời điểm, giai đoạn cuộc đời, cảm xúc chủ đạo, câu trích dẫn và ảnh kỷ niệm (tự động nén nhẹ).
   - Tự động sắp xếp theo trình tự **năm / tháng** với các mốc năm trực quan trên dòng thời gian.
   - Lọc theo giai đoạn (*Tuổi thơ, Tuổi học trò, Tuổi trẻ, Bước ngoặt, Hiện tại*), đảo thứ tự thời gian và tìm kiếm nhanh.

2. **Trả lời câu hỏi gợi ý (Guided Memoir Prompts)**
   - Thẻ câu hỏi khơi gợi ngẫu nhiên ngay đầu trang và kho **20 câu hỏi gợi ý** phân theo từng giai đoạn cuộc đời.
   - Theo dõi tiến độ các câu hỏi đã trả lời và chuyển thẳng thành chương sách.

3. **Cuốn sách cuộc đời (Life Book Mode)**
   - Trang bìa tùy biến (tên sách, tác giả, phụ đề, lời đề tặng, khoảng năm tháng của hành trình).
   - 4 phong cách giấy sách (*Giấy Cũ Cổ Điển, Xanh Rêu Hoài Niệm, Hồng Phấn Ký Ức, Đêm Trầm Lắng*).
   - Mục lục tự động theo dòng thời gian, chữ cái đầu chương (drop-cap), thanh tiến độ đọc, chỉnh cỡ chữ (`A-`/`A+`), lật trang bằng phím `←` / `→`.

4. **Lưu giữ & Chia sẻ cho gia đình, bạn bè**
   - **Gửi link đọc trực tuyến (`#share=...`):** Nén toàn bộ nội dung sách vào đường dẫn không cần tài khoản hay máy chủ; người nhận mở link sẽ vào thẳng chế độ đọc chia sẻ.
   - **Tải cuốn sách dạng file `.HTML` độc lập:** Tạo 1 file duy nhất (kèm bìa, mục lục, ảnh) để gửi trực tiếp qua Zalo, Messenger, Email — mở xem ngay trên điện thoại/máy tính không cần mạng.
   - **In sách / Lưu thành PDF:** Định dạng in sẵn trang bìa và từng chương nối tiếp.
   - **Sao lưu & Khôi phục JSON:** Tự động lưu trên `localStorage` và hỗ trợ xuất/nhập file `.json`.

## Cách sử dụng

- Mở trực tiếp file `index.html` bằng trình duyệt (Chrome, Edge, Firefox, Safari...) — không cần cài đặt hay build.
- Để gửi **link chia sẻ** mở được trên điện thoại của người thân, bạn có thể đưa thư mục này lên **GitHub Pages**, **Netlify** hoặc **Vercel** (hoặc dùng nút **Tải sách đọc độc lập (.HTML)** để gửi file trực tiếp).
