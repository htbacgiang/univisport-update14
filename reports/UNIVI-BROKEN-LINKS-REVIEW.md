# UNIVI – Rà soát link nội bộ đang 404

- Ngày lập: 25/11/2026. Nhánh: `feat/silo-structure`.
- Trạng thái: **CHƯA SỬA** link nào trong nhóm này. Không xoá link nào.
- Nguồn dữ liệu:
  - `scripts/fix-internal-links.cjs --check-live`: MongoDB, kiểm tra HTTP trên dongphucunivi.com, report tại `reports/internal-links/2026-11-24_23-32-46-dry-run/`.
  - `scripts/scan-code-links.cjs`: link viết cứng trong code.

## Cách đọc báo cáo

| Mục | Ý nghĩa |
|---|---|
| **Ứng viên** | Trang đang tồn tại, đã xuất bản và trả 200, có tiêu đề hoặc slug liên quan tới anchor. Đây chỉ là gợi ý để anh/chị chọn, chưa phải quyết định. |
| **Mức căn cứ** | **Mạnh**: tiêu đề ứng viên trùng ý anchor và slug ứng viên bắt đầu bằng slug hỏng. **Vừa**: cùng chủ đề nhưng khác góc độ. **Yếu**: chỉ cùng silo. |

Không slug nào trong nhóm này có trong `silo-mapping.csv`, `next.config.js` hay DB. Riêng `docs/knowledge/13-dong-phuc-pilates.md` và `docs/knowledge/23-internal-links.md` có nhắc các slug ngắn này. Nhiều khả năng đây là slug dự kiến lúc lập kế hoạch nội dung, còn bài thật được xuất bản với slug dài hơn. Trường hợp `/bai-viet/dong-phuc-phong-tap-theo-yeu-cau` đã được xác minh và redirect hôm 24/11 cũng theo đúng mẫu này. Để kết luận chắc chắn, cần kiểm tra GSC xem URL ngắn có từng được index hoặc có backlink không.

## Tổng hợp

| # | URL lỗi (404 live) | Số chỗ đặt link | Nguồn |
|---|---|---|---|
| 1 | `/bai-viet/may-dong-phuc-yoga` | 5 | 4 bài (DB) + `YogaUniviPage.jsx` |
| 2 | `/bai-viet/dong-phuc-pilates` | 1 | 1 bài (DB) |
| 3 | `/bai-viet/dong-phuc-hlv-pilates-giai-phap-thiet-ke-rieng-cho-studio` | 2 | 1 bài (DB) + `PilatesUniviPage.jsx` |
| 4 | `/bai-viet/univi-x-home-pilates-giai-phap-dong-phuc-pilates-cao-cap` | 1 | `PilatesUniviPage.jsx` |
| 5 | `/bai-viet/may-dong-phuc-pickleball` | 1 | `PickleballUniviPage.jsx` |

Tổng cộng 5 URL và 10 chỗ đặt link: 3 URL nằm trong DB (6 bài) và 4 link nằm trong code. Đây là "7 link" đã báo hôm 24/11, tính theo cặp URL và nguồn.

---

## 1. `/bai-viet/may-dong-phuc-yoga`

**Nơi đặt link:**

| Nguồn | _id / vị trí | Anchor text | Ngữ cảnh |
|---|---|---|---|
| `/bai-viet/20-mau-quan-ao-tap-yoga-dep-cho-nu` | `6a2e0726ad997b9d638e1924` | may đồng phục Yoga | "Mẫu 22 – Set phối màu nhận diện studio: … Hướng này hợp với chủ studio đang tìm hiểu **may đồng phục Yoga**." |
| `/bai-viet/dong-phuc-yoga-studio` | `6a2e5e1bad997b9d638e30cd` | may đồng phục Yoga | "Một dự án **may đồng phục Yoga** hiệu quả không cần nhiều SKU ngay từ đầu…" |
| `/bai-viet/ao-bra-the-thao-tap-yoga-7-tieu-chi-chon-chuan-form` | `6a2ec03fad997b9d638e3de6` | may đồng phục Yoga | "Khi **may đồng phục Yoga**, chủ studio nên chuẩn hóa mã vải, màu, bảng size, vị trí logo…" |
| `/bai-viet/dong-phuc-yoga-mua-he` | `6a2ecf58ad997b9d638e44bd` | may đồng phục Yoga | "Đó là lý do dự án **may đồng phục Yoga** nên được đánh giá theo trải nghiệm mặc và khả năng đặt bổ sung…" |
| `components/univisport/bai-viet/YogaUniviPage.jsx` (pillar `/dong-phuc-yoga`) | dòng 506 | may đồng phục Yoga chuyên dụng | "…xem thêm hồ sơ năng lực Univi và bài viết **may đồng phục Yoga chuyên dụng** trước khi lựa chọn đối tác." |

**Ứng viên thay thế:**

| Trang | Tiêu đề | Căn cứ |
|---|---|---|
| `/bai-viet/may-dong-phuc-yoga-chuyen-dung-cho-studio-va-giao-vien` | May Đồng Phục Yoga Chuyên Dụng Cho Studio Và Giáo Viên | **Mạnh**. Slug bắt đầu đúng bằng `may-dong-phuc-yoga`, tiêu đề trùng anchor trong code ("chuyên dụng"). CSV: cluster "Đồng phục studio Yoga", action "Kiểm GSC". |
| `/bai-viet/may-dong-phuc-yoga-ha-noi-5-tieu-chi-chon-xuong-phu-hop` | May Đồng Phục Yoga Hà Nội: 5 Tiêu Chí Chọn Xưởng Phù Hợp | Vừa. Cùng từ khoá nhưng nghiêng về chọn xưởng. |
| `/dong-phuc-yoga` (pillar) | Đồng phục Yoga | Vừa. Trang thương mại của silo. Không dùng được cho link trong `YogaUniviPage.jsx` vì đó chính là trang pillar. |

**Đề xuất:** dùng `/bai-viet/may-dong-phuc-yoga-chuyen-dung-cho-studio-va-giao-vien` cho cả 5 chỗ. Lưu ý: bài `/bai-viet/dong-phuc-yoga-studio` là trang cha của bài đích này trong CSV, nên link từ bài cha xuống bài con là hợp lệ. Sau khi duyệt, có thể chọn một trong hai cách:
- (a) Sửa href bằng script: thêm một cặp "URL cũ → URL đích" đã duyệt, và sửa 1 dòng trong code.
- (b) Thêm redirect 301 `/bai-viet/may-dong-phuc-yoga` → đích, nếu GSC cho thấy URL ngắn có lượt hiển thị hoặc backlink.

## 2. `/bai-viet/dong-phuc-pilates`

**Nơi đặt link:**

| Nguồn | _id | Anchor text | Ngữ cảnh |
|---|---|---|---|
| `/bai-viet/8-xu-huong-quan-ao-tap-yoga-duoc-yeu-thich-nam-2026` | `6a44b1497c7a1c630f9a376c` | đồng phục Pilates | "Pilates thường cần trang phục ôm vừa đủ… Chủ studio có thể tham khảo giải pháp **đồng phục Pilates** khi xây nhận diện dùng chung." |

**Ứng viên thay thế:**

| Trang | Tiêu đề | Căn cứ |
|---|---|---|
| `/dong-phuc-pilates` (pillar) | Đồng phục Pilates | **Mạnh**. Đúng slug, chỉ thừa tiền tố `/bai-viet/`. Ngữ cảnh "tham khảo giải pháp" khớp trang thương mại. |
| `/bai-viet/dong-phuc-pilates-cach-chon-dung-cho-studio` | Đồng Phục Pilates: Cách Chọn Đúng Cho Studio | Vừa. Bài hướng dẫn, CSV ghi "Kiểm GSC". |

**Đề xuất:** đổi sang `/dong-phuc-pilates`. Bài nguồn thuộc silo Yoga, nên đây là link chéo silo tới pillar Pilates. Liên kết này có lý do nội dung (so sánh Yoga và Pilates) và nên giữ.

## 3. `/bai-viet/dong-phuc-hlv-pilates-giai-phap-thiet-ke-rieng-cho-studio`

**Nơi đặt link:**

| Nguồn | _id / vị trí | Anchor text | Ngữ cảnh |
|---|---|---|---|
| `/bai-viet/ao-tap-pilates-theo-nhan-dien-thuong-hieu-cho-studio` | `6aed63dcb07d48c49a17618c` | giải pháp đồng phục HLV Pilates | "…Phần thiết kế riêng cho HLV được phân tích kỹ hơn trong bài **giải pháp đồng phục HLV Pilates**." |
| `components/univisport/bai-viet/PilatesUniviPage.jsx` (pillar `/dong-phuc-pilates`) | dòng 328 | đồng phục HLV Pilates | "2.2. HLV Pilates … Bài **đồng phục HLV Pilates** đi sâu hơn vào nhóm này." |

**Ứng viên thay thế:**

| Trang | Tiêu đề | Căn cứ |
|---|---|---|
| `/bai-viet/dong-phuc-hlv-pilates-giai-phap-thiet-ke-rieng-and-chat-lieu-cao-cap-cho-studio` | Đồng Phục HLV Pilates – Giải Pháp Thiết Kế Riêng & Chất Liệu Cao Cấp Cho Studio | **Mạnh**. Slug lỗi là bản rút gọn của slug này (thiếu `-and-chat-lieu-cao-cap`). Tiêu đề trùng anchor. CSV: silo pilates, "Giữ". |

**Đề xuất:** đổi cả 2 chỗ sang ứng viên trên.

## 4. `/bai-viet/univi-x-home-pilates-giai-phap-dong-phuc-pilates-cao-cap`

**Nơi đặt link:**

| Nguồn | Vị trí | Anchor text | Ngữ cảnh |
|---|---|---|---|
| `components/univisport/bai-viet/PilatesUniviPage.jsx` (pillar `/dong-phuc-pilates`) | dòng 518 | đồng phục cho Home Pilates | "…Với đồng phục ôm sát, mặc thật có ổn không quan trọng hơn nhìn mockup có đẹp không. Dự án **đồng phục cho Home Pilates** là một ví dụ thực tế về cách làm này." |

**Ứng viên thay thế:**

| Trang | Tiêu đề | Căn cứ |
|---|---|---|
| `/bai-viet/univi-x-home-pilates-giai-phap-dong-phuc-pilates-cao-cap-cho-studio-tai-ha-noi` | UNIVI x Home Pilates – Giải Pháp Đồng Phục Pilates Cao Cấp Cho Studio Tại Hà Nội | **Mạnh**. Slug lỗi là phần đầu của slug này (thiếu `-cho-studio-tai-ha-noi`). Bài là case study Home Pilates, đúng anchor. |

**Đề xuất:** đổi sang ứng viên trên. Chỉ cần sửa 1 dòng code.

## 5. `/bai-viet/may-dong-phuc-pickleball`

**Nơi đặt link:**

| Nguồn | Vị trí | Anchor text | Ngữ cảnh |
|---|---|---|---|
| `components/univisport/bai-viet/PickleballUniviPage.jsx` (pillar `/dong-phuc-pickleball`) | dòng 156, mảng `relatedLinks` | May đồng phục Pickleball theo yêu cầu | Danh sách "bài liên quan" viết tay: 10 mẫu áo Pickleball 2026 · **May đồng phục Pickleball theo yêu cầu** · Đồng phục Pickleball cho câu lạc bộ · Công nghệ UNI DRY · … |

**Ứng viên thay thế:**

| Trang | Tiêu đề | Căn cứ |
|---|---|---|
| `/bai-viet/may-dong-phuc-pickleball-cho-clb-theo-yeu-cau-or-univi` | May Đồng Phục Pickleball Cho CLB Theo Yêu Cầu | Slug và tiêu đề khớp anchor. **Tuy nhiên**, CSV xếp bài này vào nhóm "Gộp (301)" về `/bai-viet/dong-phuc-pickleball-cho-cau-lac-bo` (redirect đang `enabled:false`, chờ gộp nội dung). Nếu trỏ vào bài này, link sẽ thành redirect ngay khi gộp xong. |
| `/bai-viet/dong-phuc-pickleball-cho-cau-lac-bo` | Đồng Phục Pickleball Cho Câu Lạc Bộ: Cách Chọn Chuẩn | Đích gộp theo CSV. **Nhưng** bài này đã có ở mục kế tiếp trong cùng danh sách `relatedLinks`, nên đổi sang đây sẽ tạo link trùng. |

**Đề xuất (cần anh/chị chọn):**
- (a) Tạm trỏ về `…-cho-clb-theo-yeu-cau-or-univi` (đang 200). Khi bật redirect gộp, xoá mục này vì nó trùng mục kế tiếp.
- (b) Chờ gộp nội dung xong rồi xoá mục này, vì nội dung đã nằm trong bài CLB.

Mình chưa xoá vì anh/chị yêu cầu không xoá link khi chưa có căn cứ.

---

## Việc cần anh/chị duyệt

| # | Đề xuất | Cách sửa sau khi duyệt |
|---|---|---|
| 1 | → `/bai-viet/may-dong-phuc-yoga-chuyen-dung-cho-studio-va-giao-vien` | 4 bài DB (script, có backup) + 1 dòng code |
| 2 | → `/dong-phuc-pilates` | 1 bài DB |
| 3 | → `/bai-viet/dong-phuc-hlv-pilates-giai-phap-thiet-ke-rieng-and-chat-lieu-cao-cap-cho-studio` | 1 bài DB + 1 dòng code |
| 4 | → `/bai-viet/univi-x-home-pilates-giai-phap-dong-phuc-pilates-cao-cap-cho-studio-tai-ha-noi` | 1 dòng code |
| 5 | Chọn (a) hoặc (b) | 1 dòng code |

Ngoài phạm vi (ghi nhận, không xử lý): `/profile` và `/wishlist` trong menu người dùng là lỗi có từ trước. Component `CategoryDN.jsx` không còn được dùng nhưng vẫn chứa link 404; giữ nguyên theo quyết định ngày 25/11.
