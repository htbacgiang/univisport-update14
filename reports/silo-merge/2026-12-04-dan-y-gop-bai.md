# Dàn ý gộp bài — 6 cặp chờ gộp (lib/siloRedirects.js)

> Tạo 04/12/2026 từ bản live. So khớp tiêu đề mục/FAQ theo trùng từ khóa (không dấu) — là GỢI Ý, cần người đọc lại.
> **Điểm khớp tiêu đề:** ≥ 0,5 ✅ đích có mục tương đương · 0,25–0,5 ⚠ có thể trùng một phần · < 0,25 ❌ tiêu đề khác hẳn. **Điểm thấp KHÔNG có nghĩa đích thiếu nội dung** (cùng ý nhưng diễn đạt khác vẫn ra điểm thấp, vd. "Quản lý ẩm với UNI DRY" ~ "Thoáng khí và quản lý mồ hôi" = 0,20) — chỉ là danh sách mục cần đọc so sánh. Cột "Chữ" giúp bỏ qua mục rỗng/ngắn.

Quy trình mỗi cặp: (1) GSC xác nhận chiều gộp → (2) chép phần ⚠/❌ đáng giá sang bài đích (Dashboard) → (3) `enabled: true` trong lib/siloRedirects.js → (4) deploy, kiểm 301 + sitemap → (5) `node scripts/fix-internal-links.cjs` → (6) GSC yêu cầu lập chỉ mục bài đích.


## Tổng quan & nhận định

| Cặp | Nguồn → Đích (chữ) | FAQ nguồn mới | Độ khó gộp | Nhận định |
|---|---|---|---|---|
| 1 Gym phòng tập | 1.372 → 4.024 | 3/4 | Dễ | Đích dài gấp 3, đã bao phủ ý chính. Chỉ cần lấy **bảng "3 dòng vải theo bộ môn"** (đích không có bảng) + FAQ số lượng tối thiểu, chất liệu theo bộ môn. |
| 2 PT | 3.590 → 4.153 | 4/4 | Khó | Hai bài dài, cấu trúc khác nhau (31 vs 38 mục). Đọc lướt các mục ❌ của nguồn, chỉ lấy ví dụ/case thực tế và FAQ. |
| 3 Áo gym nam | 3.116 → 2.618 | 7/7 | Khó — **kiểm tra chiều gộp** | Nguồn DÀI hơn đích và có 7 FAQ riêng. Bắt buộc xem GSC: nếu nguồn có nhiều click/truy vấn hơn → đảo chiều trong lib/siloRedirects.js. |
| 4 Yoga mùa hè | 3.479 → 2.847 | 4/5 | Trung bình | Nguồn dài hơn nhưng slug gắn năm "2026" → giữ đích (slug bền). Chép phần "6 tiêu chí" vào đích, cập nhật tiêu đề/H2 đích cho đủ ý. |
| 5 Pickleball CLB | 4.728 → 4.238 | 4/8 | Khó | Đích là Sub-pillar → giữ đích. Nguồn nhiều mục ❌ nhưng 7 mục đã khớp; tập trung vào mục có số chữ lớn + 4 FAQ. |
| 6 Super Cool | 2.407 → 2.931 | 4/4 | Dễ — **làm thử trước** | Đích đã có định nghĩa, đặc tính, bộ môn. Lấy từ nguồn: **"Bảng thông số nhanh"** (đối chiếu bảng của đích), thành phần Polyamide/Elastane, Yoga vs Pilates, **màu sắc & bảo quản** + 2 FAQ về UNIA02/UNI DRY. Bỏ 2 FAQ chung về đặt hàng (không thuộc chủ đề vải). |

Thứ tự đề xuất: 6 → 1 → 4 → 5 → 2 → 3 (cặp 3 chờ số liệu GSC).

## Cặp 1

| | Nguồn (sẽ 301) | Đích (giữ) |
|---|---|---|
| URL | `/bai-viet/may-dong-phuc-phong-tap-gym-chuyen-nghiep-univi` | `/bai-viet/dong-phuc-phong-tap-chuyen-nghiep-cho-gym-fitness` |
| H1 | May Đồng Phục Phòng Tập Gym Chuyên Nghiệp | Đồng Phục Phòng Tập Chuyên Nghiệp Cho Gym, Fitness |
| Số chữ thân bài | 1,372 | 4,024 |
| Ảnh / bảng | 3 / 1 | 7 / 0 |
| Số mục H2/H3 | 7 | 31 |
| Câu FAQ | 4 | 10 |

### Mục của bài nguồn so với bài đích

| Mục nguồn | Chữ | Ảnh/bảng | Khớp nhất ở đích | Điểm | Gợi ý |
|---|---|---|---|---|---|
| 1. Thực Trạng: Tại Sao Đồng Phục Gym Kém Chất Lượng Đang Gây Tổn Thất Cho Phòng Tập? | 114 | 1/0 | Giải pháp đồng phục phòng tập chuyên nghiệp cho Gym & Fitness Center | 0.24 | ❌ tiêu đề khác — đọc kỹ |
| 2. Công Nghệ UNI DRY & 3 Dòng Vải Chuyên Dụng Cho Phòng Tập Gym | 52 | 0/0 | 3. Công Nghệ UNI DRY Và Chuyên Môn Hóa Chất Liệu | 0.33 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ Hệ thống 3 dòng vải theo bộ môn | 88 | 0/1 | 1.4 Hệ Thống Đồng Phục Bị Phá Vỡ Do Biến Động Nhân Sự | 0.21 | ❌ tiêu đề khác — đọc kỹ |
| 3. Tại Sao Chọn Đồng Phục Univi May Đồng Phục Gym Chuyên Nghiệp? | 197 | 1/0 | Giải pháp đồng phục phòng tập chuyên nghiệp cho Gym & Fitness Center | 0.33 | ⚠ đọc so sánh |
| 4. Lợi Ích Vượt Trội Khi Đầu Tư May Đồng Phục Gym Chuyên Nghiệp Tại Univi | 222 | 0/0 | Giải pháp đồng phục phòng tập chuyên nghiệp cho Gym & Fitness Center | 0.28 | ⚠ đọc so sánh |
| 5. Giải Pháp 2S Uniform - Chuẩn Hóa Đồng Phục Cho Toàn Chuỗi Phòng Tập | 183 | 1/0 | 2. Giải Pháp Đồng Phục Phòng Tập Phân Vai Của UNIVI | 0.40 | ⚠ đọc so sánh |
| 6. Liên Hệ Đặt Đồng Phục Gym Chuyên Nghiệp - Nhận Thiết Kế Miễn Phí | 163 | 0/0 | XÁC NHẬN THIẾT KẾ & ĐẶT CỌC | 0.27 | ⚠ đọc so sánh |

Khớp tiêu đề: ✅ 0 · ⚠ 5 · ❌ 2 mục.

### FAQ của nguồn mà đích chưa có

- Công nghệ vải đồng phục gym của Univi có gì nổi bật so với vải thông thường?
- Số lượng tối thiểu cho một đơn hàng may đồng phục gym tại Univi là bao nhiêu?
- Univi cung cấp những chất liệu vải nào phù hợp với các bộ môn tập luyện khác nhau?
- Tại sao các chuỗi phòng tập gym lớn lại tin tưởng lựa chọn Đồng phục Univi?

## Cặp 2

| | Nguồn (sẽ 301) | Đích (giữ) |
|---|---|---|
| URL | `/bai-viet/dong-phuc-personal-trainer-chon-ao-phu-hop-cho-pt` | `/bai-viet/dong-phuc-pt-chuyen-nghiep-giai-phap-xay-dung-hinh-anh-huan-luyen-vien-hien-dai` |
| H1 | Đồng phục Personal Trainer: Chọn áo phù hợp cho PT | Đồng Phục PT Chuyên Nghiệp Cho Huấn Luyện Viên |
| Số chữ thân bài | 3,590 | 4,153 |
| Ảnh / bảng | 22 / 1 | 7 / 0 |
| Số mục H2/H3 | 31 | 38 |
| Câu FAQ | 4 | 5 |

### Mục của bài nguồn so với bài đích

| Mục nguồn | Chữ | Ảnh/bảng | Khớp nhất ở đích | Điểm | Gợi ý |
|---|---|---|---|---|---|
| 1. Đồng phục Personal Trainer cần đáp ứng những yêu cầu gì? | 28 | 0/0 | 2. Vì sao PT cần đồng phục chuyên nghiệp? | 0.21 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 1.1 Thoải mái khi hướng dẫn và thị phạm động tác | 140 | 0/0 | 6.5. Giúp phòng tập phát triển sản phẩm đồng bộ | 0.13 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 1.2 Phù hợp với thời gian sử dụng | 110 | 0/0 | 8.4. Tính chi phí theo vòng đời sử dụng | 0.18 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 1.3 Dễ nhận diện trong không gian phòng tập | 66 | 0/0 | 6. Đồng phục PT hỗ trợ nhận diện phòng gym như thế nào? | 0.27 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 1.4 Đồng bộ khi đặt cho nhiều người | 65 | 1/0 | 2.4. Đồng bộ hình ảnh phòng tập | 0.22 | ❌ tiêu đề khác — đọc kỹ |
| 2. Nên chọn kiểu áo nào cho Personal Trainer? | 32 | 0/0 | 8.2. Chọn form cho nam và nữ | 0.12 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.1 Áo thể thao cổ tròn hoặc cổ trụ | 95 | 1/0 | 5.2. Khi nào nên dùng áo thun gym? | 0.14 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.3 Áo polo thể thao | 106 | 1/0 | 5.1. Khi nào nên dùng áo polo PT? | 0.40 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 2.4 Áo polo thể thao có khóa kéo | 141 | 1/0 | 5.1. Khi nào nên dùng áo polo PT? | 0.29 | ⚠ đọc so sánh |
| 3. Chọn chất liệu đồng phục PT như thế nào? | 404 | 0/1 | 7.2. Chất liệu được chọn theo trải nghiệm vận động | 0.40 | ⚠ đọc so sánh |
| CHẤT LIỆU UNI AIR - UNIA12 | 23 | 1/0 | 7.2. Chất liệu được chọn theo trải nghiệm vận động | 0.18 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ ĐẶC TÍNH CHẤT LIỆU | 109 | 0/0 | 7.2. Chất liệu được chọn theo trải nghiệm vận động | 0.20 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ MỘT SỐ MẪU THIẾT KẾ PHÙ HỢP VỚI DÒNG VẢI UNI AIR | 41 | 11/0 | 3.5. Không phù hợp vận động cường độ cao | 0.21 | ❌ tiêu đề khác — đọc kỹ |
| 4. Thiết kế đồng phục PT theo nhận diện phòng tập | 37 | 0/0 | 6. Đồng phục PT hỗ trợ nhận diện phòng gym như thế nào? | 0.50 | ✅ đã có |
| &nbsp;&nbsp;↳ 4.1 Chọn màu áo | 195 | 4/0 | 8.2. Chọn form cho nam và nữ | 0.17 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 4.2 Chọn phiên bản và vị trí logo | 96 | 0/0 | 8.3. Chốt màu thương hiệu và vị trí logo | 0.30 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 4.3 Giữ sự nhất quán giữa các nhóm nhân sự | 90 | 0/0 | 3.2. Nhanh giữ mùi | 0.11 | ❌ tiêu đề khác — đọc kỹ |
| 5. Có nên dùng chung một mẫu áo cho toàn bộ đội ngũ PT? | 189 | 1/0 | 5.1. Khi nào nên dùng áo polo PT? | 0.30 | ⚠ đọc so sánh |
| 6. Phân biệt đồng phục PT, đồng phục nhân viên Gym và áo hội viên | 154 | 0/0 | 6. Đồng phục PT hỗ trợ nhận diện phòng gym như thế nào? | 0.36 | ⚠ đọc so sánh |
| 7. Quy trình chuẩn bị khi đặt đồng phục Personal Trainer | 23 | 0/0 | 3.1. Nóng bí khi vận động | 0.18 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ Tư vấn nhu cầu | 25 | 0/0 | 3.1. Nóng bí khi vận động | 0.20 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ Thiết kế, mockup | 21 | 0/0 | 7.3. Thiết kế theo nhận diện thương hiệu | 0.29 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ Chọn chất liệu, xem mẫu vải | 18 | 0/0 | 7.2. Chất liệu được chọn theo trải nghiệm vận động | 0.27 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ May mẫu | 12 | 0/0 | 8.3. Chốt màu thương hiệu và vị trí logo | 0.12 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ HLV mặc thử và vận động | 19 | 0/0 | 3.1. Nóng bí khi vận động | 0.29 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ Điều chỉnh và chốt mẫu chuẩn | 14 | 0/0 | 8.3. Chốt màu thương hiệu và vị trí logo | 0.20 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ Sản xuất và kiểm tra chất lượng | 14 | 0/0 | 7.4. Năng lực sản xuất ổn định | 0.20 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ Giao hàng toàn quốc và lưu thông số | 16 | 0/0 | 3. Những vấn đề thường gặp với áo PT thông thường | 0.08 | ❌ tiêu đề khác — đọc kỹ |
| 8. Chi phí đặt đồng phục Personal Trainer phụ thuộc vào yếu tố nào? | 197 | 0/0 | 4. Tiêu chí của một bộ đồng phục PT hiện đại | 0.18 | ❌ tiêu đề khác — đọc kỹ |
| 9. Những sai lầm nên tránh khi đặt áo cho PT | 200 | 0/0 | 5.1. Khi nào nên dùng áo polo PT? | 0.25 | ⚠ đọc so sánh |
| 10. Đặt đồng phục Personal Trainer tại Đồng Phục Univi | 244 | 0/0 | 7.1. Chuyên sâu đồng phục thể thao B2B | 0.20 | ❌ tiêu đề khác — đọc kỹ |

Khớp tiêu đề: ✅ 1 · ⚠ 11 · ❌ 19 mục.

### FAQ của nguồn mà đích chưa có

- Đồng phục Personal Trainer (PT) tại Univi cần đáp ứng những tiêu chí quan trọng nào?
- Tại sao áo đồng phục PT cần phải kiểm tra độ co giãn và form dáng kỹ lưỡng?
- Làm thế nào để đảm bảo tính đồng bộ khi đặt may đồng phục số lượng lớn cho đội ngũ PT?
- Univi gợi ý nên chọn kiểu áo nào cho huấn luyện viên cá nhân (PT)?

## Cặp 3

| | Nguồn (sẽ 301) | Đích (giữ) |
|---|---|---|
| URL | `/bai-viet/ao-gym-nam-chuyen-dung` | `/bai-viet/ao-tap-gym-cho-nam-chon-kieu-form-va-chat-lieu-phu-hop` |
| H1 | Áo Gym Nam Chuyên Dụng: 7 Tiêu Chí Chọn Đúng Cho PT | Áo tập gym cho nam: Chọn kiểu, form và chất liệu phù hợp |
| Số chữ thân bài | 3,116 | 2,618 |
| Ảnh / bảng | 8 / 0 | 8 / 3 |
| Số mục H2/H3 | 25 | 21 |
| Câu FAQ | 7 | 3 |

### Mục của bài nguồn so với bài đích

| Mục nguồn | Chữ | Ảnh/bảng | Khớp nhất ở đích | Điểm | Gợi ý |
|---|---|---|---|---|---|
| Cách Chọn Áo Gym Nam Chuyên Dụng Cho Người Tập Chuyên Nghiệp | 208 | 1/0 | 4. Cách chọn chất liệu áo tập gym nam | 0.50 | ✅ đã có |
| 1. Áo Gym Nam Chuyên Dụng Là Gì? | 80 | 0/0 | 2. Các kiểu áo tập gym cho nam phổ biến | 0.33 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 1.1 Khác Biệt Với Áo Thun Thông Thường | 141 | 0/0 | Những lỗi thường gặp khi chọn áo | 0.22 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 1.2 Những Bộ Môn Phù Hợp | 65 | 1/0 | Áo tập gym cho nam: chọn kiểu, form và chất liệu phù hợp | 0.15 | ❌ tiêu đề khác — đọc kỹ |
| 2. 7 Tiêu Chí Chọn Áo Gym Nam Chuyên Dụng | 39 | 0/0 | 1. Áo tập gym nam cần đáp ứng tiêu chí nào? | 0.42 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 2.1 Khả Năng Thoát Ẩm Và Khô Nhanh | 135 | 1/0 | — | 0.00 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.2 Độ Co Giãn Theo Chuyển Động | 152 | 0/0 | 1.1 Không cản trở chuyển động | 0.33 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 2.3 Trọng Lượng Và Độ Dày Hợp Lý | 129 | 0/0 | Áo tập gym cho nam: chọn kiểu, form và chất liệu phù hợp | 0.07 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.4 Độ Thoáng Khí Và Vùng Thoát Nhiệt | 98 | 0/0 | — | 0.00 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.5 Form Athletic Fit Đúng Nghĩa | 123 | 0/0 | 3.3 Form rộng | 0.17 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.6 Độ Bền Vải, Màu Và Logo | 273 | 1/0 | Chọn màu sắc theo nhu cầu | 0.12 | ❌ tiêu đề khác — đọc kỹ |
| 3. Chọn Kiểu Áo Theo Bài Tập Và Vai Trò | 0 | 0/0 | Áo tập gym cho nam: chọn kiểu, form và chất liệu phù hợp | 0.29 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 3.1 Áo Cổ Tròn Và Raglan | 81 | 1/0 | 2.4 Áo ôm vừa cơ thể | 0.20 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 3.2 Polo Gym Nam | 106 | 1/0 | 2. Các kiểu áo tập gym cho nam phổ biến | 0.25 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 3.3 Tank Top Và Compression | 88 | 0/0 | 2.2 Áo ba lỗ và tank top | 0.33 | ⚠ đọc so sánh |
| 4. Trải Nghiệm Thực Tế Từ HLV The One Kickfit | 264 | 0/0 | — | 0.00 | ❌ tiêu đề khác — đọc kỹ |
| 5. Giải Pháp Áo Gym Nam Tại Đồng Phục Univi | 0 | 0/0 | 6. Khi nào nên đặt áo đồng phục cho PT hoặc phòng gym? | 0.36 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 5.1 Chọn Vải Theo Người Mặc | 136 | 0/0 | Chọn màu sắc theo nhu cầu | 0.14 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ CHẤT LIỆU ÁO POLO THỂ THAO | 15 | 0/0 | 4. Cách chọn chất liệu áo tập gym nam | 0.30 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ CHẤT LIỆU ÁO POLO VĂN PHÒNG | 93 | 1/0 | 4. Cách chọn chất liệu áo tập gym nam | 0.27 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 5.2 Từ Một Chiếc Áo Đến Hệ Đồng Phục | 69 | 0/0 | 6. Khi nào nên đặt áo đồng phục cho PT hoặc phòng gym? | 0.30 | ⚠ đọc so sánh |
| 6. Checklist Duyệt Mẫu Trước Khi Đặt Áo | 0 | 0/0 | Cách kiểm tra áo trước khi mua | 0.20 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 6.1 Tám Bước Kiểm Tra | 120 | 0/0 | Cách kiểm tra áo trước khi mua | 0.25 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 6.2 Ba Sai Lầm Cần Tránh | 133 | 1/0 | 1.1 Không cản trở chuyển động | 0.12 | ❌ tiêu đề khác — đọc kỹ |
| 7. Kết luận | 193 | 0/0 | — | 0.00 | ❌ tiêu đề khác — đọc kỹ |

Khớp tiêu đề: ✅ 1 · ⚠ 11 · ❌ 13 mục.

### FAQ của nguồn mà đích chưa có

- Áo Gym Nam Nên Chọn Chất Liệu Gì?
- Áo Gym Có Cần Co Giãn 4 Chiều Không?
- PT Nên Mặc Polo Hay Áo Cổ Tròn?
- Trọng Lượng Áo Gym Bao Nhiêu Là Phù Hợp?
- Bao Lâu Nên Thay Đồng Phục Phòng Tập?
- Có Thể Thiết Kế Áo Gym Theo Nhận Diện Thương Hiệu Không?
- Univi Nhận Đặt Áo Gym Nam Từ Bao Nhiêu Chiếc?

## Cặp 4

| | Nguồn (sẽ 301) | Đích (giữ) |
|---|---|---|
| URL | `/bai-viet/dong-phuc-yoga-mua-he-6-tieu-chi-cho-studio-nam-2026` | `/bai-viet/dong-phuc-yoga-mua-he` |
| H1 | Đồng Phục Yoga Mùa Hè: 6 Tiêu Chí Cho Studio Năm 2026 | Đồng Phục Yoga Mùa Hè: 6 Tiêu Chí Chọn Đúng Cho Studio |
| Số chữ thân bài | 3,479 | 2,847 |
| Ảnh / bảng | 9 / 0 | 6 / 1 |
| Số mục H2/H3 | 14 | 20 |
| Câu FAQ | 5 | 5 |

### Mục của bài nguồn so với bài đích

| Mục nguồn | Chữ | Ảnh/bảng | Khớp nhất ở đích | Điểm | Gợi ý |
|---|---|---|---|---|---|
| 1. Vì Sao Yoga Studio Cần Đồng Phục Riêng Cho Mùa Hè? | 368 | 1/0 | 1. Vì Sao Đồng Phục Yoga Mùa Hè Cần Tiêu Chuẩn Riêng? | 0.75 | ✅ đã có |
| 2. 6 Tiêu Chí Lựa Chọn Đồng Phục Yoga Mùa Hè | 47 | 0/0 | 1. Vì Sao Đồng Phục Yoga Mùa Hè Cần Tiêu Chuẩn Riêng? | 0.43 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 2.1 Chất Liệu Mỏng Nhẹ Và Thoáng Khí | 166 | 0/0 | CHẤT LIỆU ÁO POLO THỂ THAO | 0.25 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ CHẤT LIỆU ÁO POLO THỂ THAO | 15 | 0/0 | CHẤT LIỆU ÁO POLO THỂ THAO | 1.00 | ✅ đã có |
| &nbsp;&nbsp;↳ CHẤT LIỆU ÁO POLO VĂN PHÒNG | 93 | 1/0 | CHẤT LIỆU ÁO POLO VĂN PHÒNG | 1.00 | ✅ đã có |
| &nbsp;&nbsp;↳ 2.2 Thấm Hút Mồ Hôi Và Khô Nhanh | 169 | 0/0 | 2.2 UNI DRY Hỗ Trợ Quản Lý Mồ Hôi | 0.17 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.3 Co Giãn 4 Chiều Hỗ Trợ Vận Động | 145 | 0/0 | 4. Xây Hệ Đồng Phục Mùa Hè Theo Từng Vai Trò | 0.17 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.4 Thiết Kế Tối Giản Và Thanh Lịch | 165 | 1/0 | — | 0.00 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.5 Màu Sắc Tạo Cảm Giác Mát Mẻ | 205 | 0/0 | 4.4 Màu Sắc Và Khả Năng Đặt Bổ Sung | 0.17 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.6 Đồng Bộ Nhận Diện Thương Hiệu Studio | 160 | 1/0 | 4.2 Member Uniform Cho Học Viên Và Cộng Đồng | 0.08 | ❌ tiêu đề khác — đọc kỹ |
| 3. 6 Kiểu Đồng Phục Yoga Mùa Hè Được Yêu Thích Năm 2026 | 627 | 3/0 | 1. Vì Sao Đồng Phục Yoga Mùa Hè Cần Tiêu Chuẩn Riêng? | 0.29 | ⚠ đọc so sánh |
| 4. Đồng Phục Yoga Mùa Hè Phù Hợp Với Những Mô Hình Nào? | 220 | 1/0 | 1. Vì Sao Đồng Phục Yoga Mùa Hè Cần Tiêu Chuẩn Riêng? | 0.33 | ⚠ đọc so sánh |
| 5. Sai Lầm Thường Gặp Khi Lựa Chọn Đồng Phục Yoga Mùa Hè | 272 | 0/0 | 1. Vì Sao Đồng Phục Yoga Mùa Hè Cần Tiêu Chuẩn Riêng? | 0.29 | ⚠ đọc so sánh |
| 6. Đồng Phục Univi - Tiên Phong Giải Pháp Đồng Phục Yoga Và Pilates Chuyên Nghiệp | 213 | 0/0 | 1. Vì Sao Đồng Phục Yoga Mùa Hè Cần Tiêu Chuẩn Riêng? | 0.16 | ❌ tiêu đề khác — đọc kỹ |

Khớp tiêu đề: ✅ 3 · ⚠ 5 · ❌ 6 mục.

### FAQ của nguồn mà đích chưa có

- Có nên sử dụng trang phục Seamless cho Yoga Studio không?
- Màu sắc nào phù hợp nhất với Yoga mùa hè?
- Đồng phục Yoga và Pilates có thể dùng chung được không?
- Studio có thể thiết kế đồng phục riêng theo bộ nhận diện không?

## Cặp 5

| | Nguồn (sẽ 301) | Đích (giữ) |
|---|---|---|
| URL | `/bai-viet/may-dong-phuc-pickleball-cho-clb-theo-yeu-cau-or-univi` | `/bai-viet/dong-phuc-pickleball-cho-cau-lac-bo` |
| H1 | May Đồng Phục Pickleball Cho CLB Theo Yêu Cầu | Đồng Phục Pickleball Cho Câu Lạc Bộ: Cách Chọn Chuẩn |
| Số chữ thân bài | 4,728 | 4,238 |
| Ảnh / bảng | 5 / 0 | 7 / 1 |
| Số mục H2/H3 | 35 | 23 |
| Câu FAQ | 8 | 5 |

### Mục của bài nguồn so với bài đích

| Mục nguồn | Chữ | Ảnh/bảng | Khớp nhất ở đích | Điểm | Gợi ý |
|---|---|---|---|---|---|
| Cách May Đồng Phục Pickleball Đúng Chất Liệu Cho Đội Nhóm | 216 | 0/0 | 4. Chọn Chất Liệu Đồng Phục CLB Pickleball | 0.42 | ⚠ đọc so sánh |
| 1. May Đồng Phục Pickleball Cần Giải Quyết Những Bài Toán Nào? | 195 | 0/0 | 4. Chọn Chất Liệu Đồng Phục CLB Pickleball | 0.23 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 1.1 Bài Toán Vận Động Và Thời Tiết | 174 | 0/0 | CHẤT LIỆU ÁO POLO VĂN PHÒNG | 0.09 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 1.2 Bài Toán Nhận Diện Và Ngân Sách | 178 | 1/0 | 5. Thiết Kế Nhận Diện, Logo Và Cá Nhân Hóa | 0.18 | ❌ tiêu đề khác — đọc kỹ |
| 2. Chọn Sản Phẩm Và Form Khi May Đồng Phục Pickleball | 129 | 0/0 | 4. Chọn Chất Liệu Đồng Phục CLB Pickleball | 0.36 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 2.1 Polo, T-Shirt Và Áo Sự Kiện | 170 | 0/0 | 3.1 Polo, T-Shirt Và Áo Sự Kiện | 1.00 | ✅ đã có |
| &nbsp;&nbsp;↳ 2.2 Chân Váy, Quần Short Và Dải Size | 202 | 1/0 | 3.2 Chân Váy, Quần Short Và Dải Size | 1.00 | ✅ đã có |
| 3. Chọn Chất Liệu Khi May Đồng Phục Pickleball | 178 | 0/0 | 4. Chọn Chất Liệu Đồng Phục CLB Pickleball | 0.75 | ✅ đã có |
| &nbsp;&nbsp;↳ 3.1 UNI SUPERCOOL Cho Trải Nghiệm Mềm Mát | 164 | 0/0 | 1.1 Đồng Phục Tác Động Đến Trải Nghiệm Thành Viên | 0.17 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 3.2 UNI QUICKDRY Cho Nhu Cầu Nhẹ Và Nhanh Khô | 187 | 0/0 | 2. Tiêu Chí Cốt Lõi Của Đồng Phục Pickleball Cho Câu Lạc Bộ | 0.07 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 3.3 UNI BLENDED Cho Sự Cân Bằng | 178 | 0/0 | 7.1 Năng Lực Cần Kiểm Tra | 0.11 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ CHẤT LIỆU ÁO POLO THỂ THAO | 15 | 0/0 | CHẤT LIỆU ÁO POLO THỂ THAO | 1.00 | ✅ đã có |
| &nbsp;&nbsp;↳ CHẤT LIỆU ÁO POLO VĂN PHÒNG | 93 | 1/0 | CHẤT LIỆU ÁO POLO VĂN PHÒNG | 1.00 | ✅ đã có |
| 4. Thiết Kế Khi May Đồng Phục Pickleball Theo Nhận Diện | 127 | 0/0 | 5. Thiết Kế Nhận Diện, Logo Và Cá Nhân Hóa | 0.36 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 4.1 Xây Hệ Màu Và Thứ Bậc Logo | 167 | 0/0 | 5.1 Xây Hệ Màu Và Thứ Bậc Logo | 1.00 | ✅ đã có |
| &nbsp;&nbsp;↳ 4.2 Chọn Kỹ Thuật In, Thêu Và Cá Nhân Hóa | 178 | 1/0 | 5. Thiết Kế Nhận Diện, Logo Và Cá Nhân Hóa | 0.25 | ⚠ đọc so sánh |
| 5. Quy Trình May Đồng Phục Pickleball Theo Yêu Cầu | 110 | 0/0 | 2. Tiêu Chí Cốt Lõi Của Đồng Phục Pickleball Cho Câu Lạc Bộ | 0.29 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 5.1 Từ Brief Đến Mẫu Duyệt | 171 | 0/0 | 6.1 Từ Brief Đến Mẫu Duyệt | 1.00 | ✅ đã có |
| &nbsp;&nbsp;↳ 5.2 Từ Sản Xuất Đến Đặt Bổ Sung | 170 | 0/0 | 6.2 Từ Đợt Đầu Đến Các Lần Đặt Bổ Sung | 0.44 | ⚠ đọc so sánh |
| Từ yêu cầu đến sản phẩm 8 bước chuẩn hóa | 27 | 0/0 | 3. Xây Danh Mục Sản Phẩm Cho CLB Pickleball | 0.15 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ Tư vấn nhu cầu | 25 | 0/0 | CHẤT LIỆU ÁO POLO VĂN PHÒNG | 0.14 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ Thiết kế, mockup | 21 | 0/0 | 5. Thiết Kế Nhận Diện, Logo Và Cá Nhân Hóa | 0.25 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ Chọn chất liệu, xem mẫu vải | 18 | 0/0 | 4. Chọn Chất Liệu Đồng Phục CLB Pickleball | 0.30 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ May mẫu | 12 | 0/0 | 6.1 Từ Brief Đến Mẫu Duyệt | 0.20 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ HLV mặc thử và vận động | 19 | 0/0 | CHẤT LIỆU ÁO POLO VĂN PHÒNG | 0.10 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ Điều chỉnh và chốt mẫu chuẩn | 14 | 0/0 | 6.1 Từ Brief Đến Mẫu Duyệt | 0.12 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ Sản xuất và kiểm tra chất lượng | 14 | 0/0 | 7.1 Năng Lực Cần Kiểm Tra | 0.22 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ Giao hàng toàn quốc và lưu thông số | 20 | 0/0 | 4.1 So Sánh Ba Hướng Chất Liệu | 0.08 | ❌ tiêu đề khác — đọc kỹ |
| 6. Cách Đánh Giá Xưởng May Đồng Phục Pickleball | 97 | 0/0 | 7. Cách Chọn Đối Tác Đồng Phục Pickleball Cho CLB | 0.33 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 6.1 Năng Lực R&D Và Kiểm Soát Chất Liệu | 176 | 0/0 | 7.1 Năng Lực Cần Kiểm Tra | 0.38 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 6.2 Năng Lực Sản Xuất Và Đồng Hành B2B | 167 | 0/0 | 7.1 Năng Lực Cần Kiểm Tra | 0.20 | ❌ tiêu đề khác — đọc kỹ |
| 7. Vì Sao Chọn UNIVI Khi May Đồng Phục Pickleball? | 85 | 0/0 | 4. Chọn Chất Liệu Đồng Phục CLB Pickleball | 0.36 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 7.1 Hệ Sản Phẩm Chuyên Dụng Cho Pickleball | 163 | 0/0 | 3. Xây Danh Mục Sản Phẩm Cho CLB Pickleball | 0.30 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 7.2 Giải Pháp Cho CLB, Học Viện Và Giải Đấu | 242 | 1/0 | 6.2 Từ Đợt Đầu Đến Các Lần Đặt Bổ Sung | 0.08 | ❌ tiêu đề khác — đọc kỹ |
| Liên Hệ Với Xưởng May Đồng Phục Univi Ngay Hôm Nay | 106 | 0/0 | 1. Vì Sao CLB Cần Một Hệ Đồng Phục Thay Vì Một Mẫu Áo? | 0.18 | ❌ tiêu đề khác — đọc kỹ |

Khớp tiêu đề: ✅ 7 · ⚠ 12 · ❌ 16 mục.

### FAQ của nguồn mà đích chưa có

- Polo hay T-shirt phù hợp với đồng phục Pickleball hơn?
- UNIVI có hỗ trợ thiết kế áo Pickleball theo màu thương hiệu không?
- Số lượng tối thiểu khi may đồng phục Pickleball là bao nhiêu?
- UNIVI có phù hợp với CLB, học viện và giải đấu không?

## Cặp 6

| | Nguồn (sẽ 301) | Đích (giữ) |
|---|---|---|
| URL | `/bai-viet/vai-super-cool-la-gi-cach-chon-cho-dong-phuc` | `/bai-viet/vai-super-cool-la-gi` |
| H1 | Vải Super Cool Là Gì? Cách Chọn Cho Đồng Phục | Vải Super Cool Là Gì? Cách Chọn Đúng Cho Đồng Phục |
| Số chữ thân bài | 2,407 | 2,931 |
| Ảnh / bảng | 4 / 1 | 4 / 1 |
| Số mục H2/H3 | 18 | 12 |
| Câu FAQ | 4 | 3 |

### Mục của bài nguồn so với bài đích

| Mục nguồn | Chữ | Ảnh/bảng | Khớp nhất ở đích | Điểm | Gợi ý |
|---|---|---|---|---|---|
| 1. Vải Super Cool là gì? | 110 | 0/0 | 1. Vải Super Cool Là Gì? | 1.00 | ✅ đã có |
| &nbsp;&nbsp;↳ 1.1. Bảng thông số nhanh | 214 | 1/1 | 1.2 Super Cool Khác Gì Với Cách Gọi "Vải Mát" Thông Thường? | 0.08 | ❌ tiêu đề khác — đọc kỹ |
| 2. Thành phần UNI SUPERCOOL giải thích bằng ngôn ngữ đời thường | 0 | 0/0 | 1.1 Bản Chất Của UNI SUPERCOOL | 0.15 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.1. Polyamide: nền mềm, mượt và mát | 148 | 1/0 | 1.2 Super Cool Khác Gì Với Cách Gọi "Vải Mát" Thông Thường? | 0.08 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.2. Elastane: giúp vải co giãn và trở lại form | 102 | 0/0 | 1. Vải Super Cool Là Gì? | 0.11 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 2.3. Polyester khác gì Polyamide? | 133 | 0/0 | 1.2 Super Cool Khác Gì Với Cách Gọi "Vải Mát" Thông Thường? | 0.09 | ❌ tiêu đề khác — đọc kỹ |
| 3. Cảm giác mặc khi vận động và làm việc cả ngày | 0 | 0/0 | 2. Đặc Tính Của Vải Super Cool Khi Vận Động | 0.14 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 3.1. Cảm giác mặc: mềm, mượt, mát, mịn | 114 | 0/0 | 1.2 Super Cool Khác Gì Với Cách Gọi "Vải Mát" Thông Thường? | 0.07 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 3.2. Độ thoáng: giảm cảm giác bí khi cơ thể sinh nhiệt | 117 | 0/0 | 2.3 Co Giãn Và Giảm Ma Sát | 0.09 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 3.3. Quản lý ẩm với công nghệ UNI DRY | 117 | 0/0 | 2.2 Thoáng Khí Và Quản Lý Mồ Hôi | 0.20 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 3.4. Co giãn và hồi form trong chuyển động | 120 | 1/0 | 2.3 Co Giãn Và Giảm Ma Sát | 0.12 | ❌ tiêu đề khác — đọc kỹ |
| 4. UNI SUPERCOOL cho Yoga và Pilates | 0 | 0/0 | 1.1 Bản Chất Của UNI SUPERCOOL | 0.33 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 4.1. Yoga: ưu tiên cảm giác như "làn da thứ hai" | 120 | 0/0 | — | 0.00 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 4.2. Pilates: ôm vừa đủ để quan sát căn chỉnh | 104 | 1/0 | 2.3 Co Giãn Và Giảm Ma Sát | 0.09 | ❌ tiêu đề khác — đọc kỹ |
| 5. Khi nào nên chọn dòng vải khác | 192 | 0/0 | 2. Đặc Tính Của Vải Super Cool Khi Vận Động | 0.22 | ❌ tiêu đề khác — đọc kỹ |
| 6. Chọn màu và bảo quản áo | 0 | 0/0 | CHẤT LIỆU ÁO POLO THỂ THAO | 0.11 | ❌ tiêu đề khác — đọc kỹ |
| &nbsp;&nbsp;↳ 6.1. UNI SUPERCOOL có bao nhiêu màu? | 114 | 0/0 | 1.1 Bản Chất Của UNI SUPERCOOL | 0.29 | ⚠ đọc so sánh |
| &nbsp;&nbsp;↳ 6.2. Cách bảo quản áo Super Cool | 176 | 0/0 | 1. Vải Super Cool Là Gì? | 0.29 | ⚠ đọc so sánh |

Khớp tiêu đề: ✅ 1 · ⚠ 3 · ❌ 14 mục.

### FAQ của nguồn mà đích chưa có

- Vải UNI SUPERCOOL (UNIA02) phù hợp với những bộ môn và đối tượng nào?
- Công nghệ thoát ẩm UNI DRY trên đồng phục Univi hoạt động như thế nào?
- Đồng Phục Univi có chính sách đặt hàng tối thiểu và hỗ trợ thiết kế như thế nào cho doanh nghiệp?
- Univi có lưu giữ thông số để tái đặt đồng bộ khi phòng tập mở rộng chi nhánh không?

