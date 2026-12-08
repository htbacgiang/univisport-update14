# UNIVI – Hồ sơ duyệt migration dữ liệu silo

- **Ngày:** 25/11/2026
- **Nhánh:** `feat/silo-structure` (chưa merge)
- **DB:** `univisport_db` (production)
- **Trạng thái:** chưa chạy `--apply`, chưa ghi MongoDB, chưa sửa internal link, chưa deploy, chưa purge Cloudflare.
- Mọi số liệu dưới đây lấy từ các lần chạy **chỉ đọc** ngày 25/11/2026.

---

## 1. Kiểm tra backup

Lệnh: `node scripts/verify-backup.cjs --dir=backups/2026-11-24_16-11-27` (chỉ đọc).
Kết quả chi tiết: `backups/2026-11-24_16-11-27/verify-2026-11-24_23-57-47.json`.

| Collection | Yêu cầu | File backup | DB hiện tại | sha256 khớp manifest | EJSON đọc lại | `_id` khớp | Document đổi / thêm / mất sau backup | Kết luận |
|---|---|---|---|---|---|---|---|---|
| posts | 94/94 | 94 | 94 | ✅ | ✅ | ✅ | 0 / 0 / 0 | ✅ |
| categoryarticles | 0/0 | 0 | 0 | ✅ | ✅ (`[]`) | ✅ | 0 / 0 / 0 | ✅ collection rỗng thật trong DB |
| categoryarticlesettings | 6/6 | 6 | 6 | ✅ | ✅ | ✅ | 0 / 0 / 0 | ✅ |

- Backup tạo lúc 2026-11-24T16:11:27Z.
- So từng document giữa file và DB (EJSON canonical): **không có bài nào bị sửa kể từ lúc backup**. Backup phản ánh chính xác trạng thái DB hiện tại.
- `categoryarticles` rỗng là đúng. Nội dung các trang danh mục nằm trong code JSX, không nằm trong DB.

## 2. Dry-run migration

Lệnh: `node scripts/silo-import.cjs` (mặc định dry-run).
Báo cáo: `reports/silo-migration/2026-11-24_23-58-12-dry-run/` (gồm `plan.csv`, `conflicts.csv`, `unclassified-posts.csv`, `summary.json`…).

| Chỉ số | Kỳ vọng | Thực tế |
|---|---|---|
| Bài trong DB | 94 | **94** |
| Bài được phân loại (sẽ ghi) | 93 | **93** |
| Bài nháp không phân loại | 1 | **1** |
| Xung đột (giá trị DB khác CSV) | 0 | **0** |
| Trường sẽ ghi | 465 = 93 × 5 | **465** |
| Lần chạy thứ 2: trường còn cần ghi | 0 | **0** (idempotency `ok: true`) |
| Dòng CSV không khớp bài / bài sai vị trí URL | 0 | 0 / 0 |
| Cảnh báo parentUrl (cha không tồn tại / là nháp) | 0 | 0 |
| URL công khai bị trùng | 0 | 0 |

**Đối chiếu CSV:** 131 dòng = 93 bài + 3 dòng alias redirect `enable_now` (bỏ qua vì URL sẽ 301) + 35 trang code / danh mục (không phải bài trong DB).

- 3 dòng alias: `/dong-phuc-pt`, `/dong-phuc-yoga-pilates`, `/vai-super-cool-la-gi`.
- Cả 93 bài đều **đã xuất bản** (`isDraft` khác true).
- Mỗi bài có đủ 5 trường.
- Không bài nào đã có sẵn giá trị silo.

**Phân bố theo silo:**

| Silo | Bài |
|---|---|
| gym | 38 |
| yoga | 13 |
| pickleball | 11 |
| chat-lieu | 8 |
| pilates | 7 |
| xuong-may | 5 |
| hub-the-thao | 4 |
| doanh-nghiep | 4 |
| the-thao-khac | 2 |
| none | 1 |
| **Tổng** | **93** |

**Phân bố theo vai trò (`siloRole`):**

| Vai trò | Bài |
|---|---|
| Bài hỗ trợ | 64 |
| Case study | 15 |
| Sub-pillar | 10 |
| Pillar | 1 |
| Case tổng hợp | 1 |
| Trùng hub | 1 |
| Trang tin cậy | 1 |

Có 16 bài mang `isCaseStudy = true`.

## 3. Các trường sẽ được ghi

Chỉ ghi **5 trường** vào collection `posts`, với giá trị lấy nguyên văn từ `silo-mapping.csv`:

| Trường | Kiểu | Nguồn (cột CSV) | Ràng buộc |
|---|---|---|---|
| `silo` | string | `silo_key` | Phải thuộc danh sách silo trong `lib/siloConfig.js` (enum trong model) |
| `cluster` | string | `cluster` | Nguyên văn |
| `isCaseStudy` | boolean | `is_case_study` (`yes` → true) | |
| `parentUrl` | string | `parent_url` | Silo `the-thao-khac` bắt buộc trỏ tới một trong 4 pillar môn thể thao |
| `siloRole` | string | `role` | Nguyên văn |

**Không ghi:**
- `title`, `content`, `slug`, `isDraft`, `isDirectPost`, `meta`, `tags`, `category`, `thumbnail`, `postAuthor`, `faqs`.
- `createdAt`, `updatedAt`. Script ghi bằng driver MongoDB trực tiếp, không qua Mongoose, nên `updatedAt` và `lastmod` trong sitemap không đổi.
- Bất kỳ trường nào khác.

### Rà soát `scripts/silo-import.cjs`

| Yêu cầu | Cách script đảm bảo | Bằng chứng |
|---|---|---|
| Chỉ cập nhật các trường silo | Đối tượng `$set` được dựng bằng vòng lặp trên hằng `FIELDS` (đúng 5 trường). Lệnh ghi duy nhất là `bulkWrite` với `updateOne` + `$set`. Không có `replaceOne`, `deleteOne`, `insert` hay `$unset`. | Đọc code. Mô phỏng: 93 lệnh, **0 lệnh** có gì ngoài `$set` 5 trường. |
| Không ghi đè nội dung, trạng thái, slug | Chỉ `$set` các trường **đang trống**. Mỗi lệnh có điều kiện lọc "trường còn trống", nên nếu ai đó điền giá trị trong lúc chạy thì lệnh không khớp và không ghi. Giá trị đã có mà khác CSV được báo là xung đột, không ghi. | Mô phỏng trên bản sao dữ liệu: 93 document đổi, **0 trường ngoài phạm vi** bị đổi, bài nháp không bị đụng tới. |
| Điều kiện trước khi ghi | `--apply` bắt buộc có `--backup=`; manifest posts phải `verified`; sha256 `posts.json` phải khớp manifest; số bài DB phải bằng số bài trong backup. | Đọc code (`checkBackup`). |
| Xử lý lỗi và báo số document | *Bổ sung ngày 25/11:* bắt lỗi `bulkWrite` (BulkWriteError, mất kết nối) và vẫn ghi `applied-log.json` gồm số lệnh kế hoạch, matched, modified và lỗi từng lệnh. Sau khi ghi, đọc lại DB từng bài để so 5 trường với kế hoạch (`verifiedOk`, `verifyFailed`). Exit code 2 nếu có lỗi hoặc có bài lệch kế hoạch. | Mô phỏng lỗi giữa chừng: log báo **50/93** đã ghi, 43 bài chưa ghi, 1 lệnh lỗi, exit 2. Chạy lại chỉ ghi phần còn thiếu nhờ tính idempotent. |
| Chạy lại an toàn | Như trên: chỉ ghi trường trống, có điều kiện lọc. | Dry-run giả lập lần 2: 0 trường. |
| Lệch phiên bản ObjectId | *Bổ sung ngày 25/11:* bộ lọc dùng chính `_id` driver đọc ra, không tạo lại ObjectId bằng gói `bson` riêng. | Đọc code. |

**Về bản mô phỏng:** chạy đúng nhánh `--apply` của script, nhưng thay hàm kết nối bằng DB giả trong bộ nhớ, nạp dữ liệu từ `backups/2026-11-24_16-11-27/posts.json`. **Không kết nối MongoDB thật.** Log của các lần mô phỏng đã được chuyển ra khỏi repo.

## 4. Danh sách 93 bài

Sắp theo silo, rồi theo cluster. Cột silo, cluster, siloRole, isCaseStudy và parentUrl là giá trị **sẽ ghi**. Nguồn: `plan.csv`.

| # | URL | _id | silo | cluster | siloRole | isCaseStudy | parentUrl |
|---|---|---|---|---|---|---|---|
| 1 | `/bai-viet/dong-phuc-cho-diamond-fitness-and-yoga-ha-tinh` | `6aa0c1eeb819ea0eca09742b` | gym | Case study Gym | Case study | true | `/dong-phuc-gym` |
| 2 | `/bai-viet/dong-phuc-hlv-goldmark-fitness-chuan-form-and-chuyen-nghiep-trong-van-hanh` | `6a40df3169727239bc541a50` | gym | Case study Gym | Case study | true | `/dong-phuc-gym` |
| 3 | `/bai-viet/feedback-ahagym` | `6a40cb2469727239bc541528` | gym | Case study Gym | Case study | true | `/dong-phuc-gym` |
| 4 | `/bai-viet/feedback-dong-phuc-a100-gym-dabaco-tu-son` | `6ad30322ca403e6d39339498` | gym | Case study Gym | Case study | true | `/dong-phuc-gym` |
| 5 | `/bai-viet/feedback-dong-phuc-one-coach-fitness-bac-ninh-or-univi` | `6ad36671dac24b7cc1c58527` | gym | Case study Gym | Case study | true | `/dong-phuc-gym` |
| 6 | `/bai-viet/feedback-the-one-kickfit-ao-gym-pt-thoang-nhe-univi` | `6a3a489cfa0a8008e538cc7f` | gym | Case study Gym | Case study | true | `/dong-phuc-gym` |
| 7 | `/bai-viet/fysyk-gym-mau-ao-gym-cho-doi-ngu-hlv-or-dong-phuc-univi` | `6a9fd4bdb819ea0eca095421` | gym | Case study Gym | Case study | true | `/dong-phuc-gym` |
| 8 | `/bai-viet/univi-dong-hanh-cung-fitcaree` | `6a412f1a3cc5be1b6afc36ae` | gym | Case study Gym | Case study | true | `/dong-phuc-gym` |
| 9 | `/bai-viet/welly-fitness-chon-univi-dong-phuc-5-sao-chuan-cong-nghe` | `6a298fec23a9b78c2df33fba` | gym | Case study Gym | Case study | true | `/dong-phuc-gym` |
| 10 | `/bai-viet/ao-gym-cach-chon-ao-tap-phu-hop-cho-hlv-va-phong-gym` | `6ab5d56a223ef0d5155d73da` | gym | Chọn áo gym | Bài hỗ trợ | false | `/bai-viet/quan-ao-tap-gym-chuyen-dung-7-tieu-chi-chon-dung-or-univi` |
| 11 | `/bai-viet/ao-gym-chuyen-dung-cho-phong-tap-pt-and-fitness` | `6ab085346448b994e80dd64b` | gym | Chọn áo gym | Bài hỗ trợ | false | `/bai-viet/quan-ao-tap-gym-chuyen-dung-7-tieu-chi-chon-dung-or-univi` |
| 12 | `/bai-viet/ao-gym-nam-chuyen-dung` | `6a447bbd18461dc62c2fabf3` | gym | Chọn áo gym | Bài hỗ trợ | false | `/bai-viet/ao-tap-gym-cho-nam-chon-kieu-form-va-chat-lieu-phu-hop` |
| 13 | `/bai-viet/ao-tap-gym-cho-nam-chon-kieu-form-va-chat-lieu-phu-hop` | `6ad5f7358734d14870fd9bb4` | gym | Chọn áo gym | Bài hỗ trợ | false | `/bai-viet/quan-ao-tap-gym-chuyen-dung-7-tieu-chi-chon-dung-or-univi` |
| 14 | `/bai-viet/polo-hay-ao-thun-the-thao-phong-tap-univi` | `69f789830587477486d3abab` | gym | Chọn áo gym | Bài hỗ trợ | false | `/bai-viet/quan-ao-tap-gym-chuyen-dung-7-tieu-chi-chon-dung-or-univi` |
| 15 | `/bai-viet/quan-ao-tap-gym-chuyen-dung-7-tieu-chi-chon-dung-or-univi` | `6a042422413f301892ca4deb` | gym | Chọn áo gym | Sub-pillar | false | `/dong-phuc-gym` |
| 16 | `/bai-viet/dong-phuc-chuoi-phong-tap` | `6a245cd8799d376ff99cab89` | gym | Chuỗi & Fitness center | Bài hỗ trợ | false | `/dong-phuc-fitness-center` |
| 17 | `/dong-phuc-fitness-center` | `6a08a6a02d903806b8b43041` | gym | Chuỗi & Fitness center | Sub-pillar | false | `/dong-phuc-gym` |
| 18 | `/bai-viet/bao-gia-dong-phuc-gym-pt-thang-10` | `6ac0a905cebc615c6ab3ee30` | gym | Đặt may & báo giá Gym | Bài hỗ trợ | false | `/dong-phuc-gym` |
| 19 | `/bai-viet/bao-gia-may-dong-phuc-phong-tap-8-yeu-to-can-biet` | `6a251ec8aa6aa28001e734c4` | gym | Đặt may & báo giá Gym | Bài hỗ trợ | false | `/bai-viet/bao-gia-dong-phuc-gym-pt-thang-10` |
| 20 | `/bai-viet/dat-may-dong-phuc-gym-so-luong-lon` | `6a250bffefa1361925c1d534` | gym | Đặt may & báo giá Gym | Bài hỗ trợ | false | `/dong-phuc-gym` |
| 21 | `/bai-viet/dong-phuc-phong-tap-theo-yeu-cau-7-buoc-trien-khai-dung` | `6a24d0d7799d376ff99cbb22` | gym | Đặt may & báo giá Gym | Bài hỗ trợ | false | `/dong-phuc-gym` |
| 22 | `/bai-viet/xuong-may-dong-phuc-phong-tap-ha-noi-7-tieu-chi-can-biet` | `6a245483799d376ff99ca52b` | gym | Đặt may & báo giá Gym | Bài hỗ trợ | false | `/dong-phuc-gym` |
| 23 | `/bai-viet/dong-phuc-phong-tap-chuyen-nghiep-cho-gym-fitness` | `6a429c2cf33aaea3b044fa76` | gym | Đồng phục phòng tập | Sub-pillar | false | `/dong-phuc-gym` |
| 24 | `/bai-viet/dong-phuc-phong-tap-the-duc-univi` | `6a02cedddb38c7ff65f66ab9` | gym | Đồng phục phòng tập | Bài hỗ trợ | false | `/bai-viet/dong-phuc-phong-tap-chuyen-nghiep-cho-gym-fitness` |
| 25 | `/bai-viet/may-dong-phuc-phong-tap-gym-chuyen-nghiep-univi` | `69f04ffcb0089ec8f5aa9ee6` | gym | Đồng phục phòng tập | Bài hỗ trợ | false | `/bai-viet/dong-phuc-phong-tap-chuyen-nghiep-cho-gym-fitness` |
| 26 | `/bai-viet/may-quan-legging-dong-phuc-phong-tap-cao-cap-univi` | `69ef558ae6acaa619192b38b` | gym | Đồng phục phòng tập | Bài hỗ trợ | false | `/bai-viet/dong-phuc-phong-tap-chuyen-nghiep-cho-gym-fitness` |
| 27 | `/bai-viet/phong-gym-private-duoi-10-nhan-su-nen-mac-gi-cho-dung-nhat` | `6a3b74be6b1bf0299a8592d6` | gym | Đồng phục phòng tập | Bài hỗ trợ | false | `/bai-viet/dong-phuc-phong-tap-chuyen-nghiep-cho-gym-fitness` |
| 28 | `/bai-viet/20-mau-ao-gym-dep-cho-phong-tap-and-pt-studio-2026` | `6a41ebf03cc5be1b6afc534b` | gym | Mẫu áo gym | Sub-pillar | false | `/dong-phuc-gym` |
| 29 | `/bai-viet/3-mau-ao-gym-duoc-ua-chuong-tai-univi` | `6aeb7498c8cd5c862b6c5e44` | gym | Mẫu áo gym | Bài hỗ trợ | false | `/bai-viet/20-mau-ao-gym-dep-cho-phong-tap-and-pt-studio-2026` |
| 30 | `/bai-viet/ao-gym-dai-tay-8-mau-and-cach-chon-cho-phong-tap-or-univi` | `6aaaa39a425646a234b70d9f` | gym | Mẫu áo gym | Bài hỗ trợ | false | `/bai-viet/20-mau-ao-gym-dep-cho-phong-tap-and-pt-studio-2026` |
| 31 | `/bai-viet/mau-ao-gym-theo-concept-phong-tap-chon-the-nao-cho-dung` | `6aec8243217bb6429fef5f6d` | gym | Mẫu áo gym | Bài hỗ trợ | false | `/bai-viet/20-mau-ao-gym-dep-cho-phong-tap-and-pt-studio-2026` |
| 32 | `/bai-viet/dong-phuc-groupx-6-uu-tien-quan-trong-nhat-nam-2026` | `6a48a4275a132caf875485d4` | gym | Nhân sự phòng tập | Bài hỗ trợ | false | `/dong-phuc-gym` |
| 33 | `/bai-viet/dong-phuc-le-tan-phong-gym` | `6a2238887bd7cdf33ce73bb9` | gym | Nhân sự phòng tập | Bài hỗ trợ | false | `/dong-phuc-gym` |
| 34 | `/bai-viet/ao-gym-hlv-ha-noi-vi-sao-80-phong-tap-chon-univi` | `69f835bcc757ab0f0503d43a` | gym | PT & HLV | Bài hỗ trợ | false | `/bai-viet/dong-phuc-pt-chuyen-nghiep-giai-phap-xay-dung-hinh-anh-huan-luyen-vien-hien-dai` |
| 35 | `/bai-viet/ao-polo-the-thao-cho-hlv-phong-tap-vi-sao-khac-polo-truyen-thong` | `6abb22fe223ef0d5155e3889` | gym | PT & HLV | Bài hỗ trợ | false | `/bai-viet/dong-phuc-pt-chuyen-nghiep-giai-phap-xay-dung-hinh-anh-huan-luyen-vien-hien-dai` |
| 36 | `/bai-viet/dia-chi-dat-may-ao-pt-gym-tai-ha-noi-chat-luong` | `69edf283f8f04cc7873fbe27` | gym | PT & HLV | Bài hỗ trợ | false | `/bai-viet/dong-phuc-pt-chuyen-nghiep-giai-phap-xay-dung-hinh-anh-huan-luyen-vien-hien-dai` |
| 37 | `/bai-viet/dong-phuc-personal-trainer-chon-ao-phu-hop-cho-pt` | `6ad39cfdcefaabb70feca515` | gym | PT & HLV | Bài hỗ trợ | false | `/bai-viet/dong-phuc-pt-chuyen-nghiep-giai-phap-xay-dung-hinh-anh-huan-luyen-vien-hien-dai` |
| 38 | `/bai-viet/dong-phuc-pt-chuyen-nghiep-giai-phap-xay-dung-hinh-anh-huan-luyen-vien-hien-dai` | `6a093ab72113796574d6cf5d` | gym | PT & HLV | Sub-pillar | false | `/dong-phuc-gym` |
| 39 | `/bai-viet/ao-bra-the-thao-tap-yoga-7-tieu-chi-chon-chuan-form` | `6a2ec03fad997b9d638e3de6` | yoga | Áo bra | Bài hỗ trợ | false | `/bai-viet/ao-bra-the-thao-univi-vai-polyamide-mem-min-nang-do-chuan-khoa-hoc` |
| 40 | `/bai-viet/ao-bra-the-thao-univi-vai-polyamide-mem-min-nang-do-chuan-khoa-hoc` | `69f099eab0089ec8f5aaa7c8` | yoga | Áo bra | Bài hỗ trợ | false | `/dong-phuc-yoga` |
| 41 | `/bai-viet/dong-phuc-yoga-cao-cap-vai-super-cool-mem-min-or-univi` | `6a02d94fdb38c7ff65f67261` | yoga | Đồng phục studio Yoga | Bài hỗ trợ | false | `/bai-viet/dong-phuc-yoga-studio` |
| 42 | `/bai-viet/dong-phuc-yoga-mua-he` | `6a2ecf58ad997b9d638e44bd` | yoga | Đồng phục studio Yoga | Bài hỗ trợ | false | `/bai-viet/dong-phuc-yoga-studio` |
| 43 | `/bai-viet/dong-phuc-yoga-mua-he-6-tieu-chi-cho-studio-nam-2026` | `6a4871ab5a132caf8754765e` | yoga | Đồng phục studio Yoga | Bài hỗ trợ | false | `/bai-viet/dong-phuc-yoga-mua-he` |
| 44 | `/bai-viet/dong-phuc-yoga-studio` | `6a2e5e1bad997b9d638e30cd` | yoga | Đồng phục studio Yoga | Sub-pillar | false | `/dong-phuc-yoga` |
| 45 | `/bai-viet/may-dong-phuc-yoga-chuyen-dung-cho-studio-va-giao-vien` | `6a2606194c9a04bb234bb2b1` | yoga | Đồng phục studio Yoga | Bài hỗ trợ | false | `/bai-viet/dong-phuc-yoga-studio` |
| 46 | `/bai-viet/may-dong-phuc-yoga-ha-noi-5-tieu-chi-chon-xuong-phu-hop` | `6a2f9a333c2d968cd733cad6` | yoga | Đồng phục studio Yoga | Bài hỗ trợ | false | `/bai-viet/dong-phuc-yoga-studio` |
| 47 | `/bai-viet/20-mau-quan-ao-tap-yoga-dep-cho-nu` | `6a2e0726ad997b9d638e1924` | yoga | Quần áo tập Yoga | Bài hỗ trợ | false | `/bai-viet/quan-ao-tap-yoga-6-tieu-chi-lua-chon-nam-2026` |
| 48 | `/bai-viet/8-xu-huong-quan-ao-tap-yoga-duoc-yeu-thich-nam-2026` | `6a44b1497c7a1c630f9a376c` | yoga | Quần áo tập Yoga | Bài hỗ trợ | false | `/bai-viet/quan-ao-tap-yoga-6-tieu-chi-lua-chon-nam-2026` |
| 49 | `/bai-viet/quan-ao-tap-yoga-6-tieu-chi-lua-chon-nam-2026` | `6a479f005a132caf8754596e` | yoga | Quần áo tập Yoga | Sub-pillar | false | `/dong-phuc-yoga` |
| 50 | `/bai-viet/quan-ao-tap-yoga-nu-cao-cap-8-tieu-chi-chon-dung-2026` | `6a4509565a132caf87540f19` | yoga | Quần áo tập Yoga | Bài hỗ trợ | false | `/bai-viet/quan-ao-tap-yoga-6-tieu-chi-lua-chon-nam-2026` |
| 51 | `/bai-viet/quan-ao-yoga-nu-univi-vai-super-cool-mem-min-co-gian-4-chieu` | `69ef9a44138e5e08f571e9ee` | yoga | Quần áo tập Yoga | Bài hỗ trợ | false | `/bai-viet/quan-ao-tap-yoga-6-tieu-chi-lua-chon-nam-2026` |
| 52 | `/bai-viet/ao-tap-pilates-cach-chon-form-vai-va-mau-phu-hop` | `6ac2faaecebc615c6ab45a16` | pilates | Áo tập Pilates | Sub-pillar | false | `/dong-phuc-pilates` |
| 53 | `/bai-viet/ao-tap-pilates-theo-nhan-dien-thuong-hieu-cho-studio` | `6aed63dcb07d48c49a17618c` | pilates | Áo tập Pilates | Bài hỗ trợ | false | `/bai-viet/ao-tap-pilates-cach-chon-form-vai-va-mau-phu-hop` |
| 54 | `/bai-viet/bao-gia-dong-phuc-pilates-10-2026-cho-studio` | `6ac0c96bcebc615c6ab40057` | pilates | Báo giá Pilates | Bài hỗ trợ | false | `/dong-phuc-pilates` |
| 55 | `/bai-viet/feedback-dong-phuc-cho-chuoi-hpilates` | `6ac4eb68cebc615c6ab4af73` | pilates | Case study Pilates | Case study | true | `/dong-phuc-pilates` |
| 56 | `/bai-viet/univi-x-home-pilates-giai-phap-dong-phuc-pilates-cao-cap-cho-studio-tai-ha-noi` | `6aacb3a06448b994e80d556f` | pilates | Case study Pilates | Case study | true | `/dong-phuc-pilates` |
| 57 | `/bai-viet/dong-phuc-hlv-pilates-giai-phap-thiet-ke-rieng-and-chat-lieu-cao-cap-cho-studio` | `6aac087c425646a234b73c75` | pilates | Đồng phục studio Pilates | Bài hỗ trợ | false | `/dong-phuc-pilates` |
| 58 | `/bai-viet/dong-phuc-pilates-cach-chon-dung-cho-studio` | `6a2ed8f0ad997b9d638e4e05` | pilates | Đồng phục studio Pilates | Bài hỗ trợ | false | `/dong-phuc-pilates` |
| 59 | `/bai-viet/bao-gia-ao-pickleball-theo-so-luong-102026` | `6ac8fbca607d267accc18f94` | pickleball | Báo giá Pickleball | Bài hỗ trợ | false | `/dong-phuc-pickleball` |
| 60 | `/bai-viet/dong-phuc-pickleball-3-van-de-doi-nhom-can-tranh-khi-may` | `6a3d5e8e2fd00dc12683590d` | pickleball | Đồng phục CLB | Bài hỗ trợ | false | `/bai-viet/dong-phuc-pickleball-cho-cau-lac-bo` |
| 61 | `/bai-viet/dong-phuc-pickleball-cho-cau-lac-bo` | `6a2b9cf223a9b78c2df38ee1` | pickleball | Đồng phục CLB | Sub-pillar | false | `/dong-phuc-pickleball` |
| 62 | `/bai-viet/dong-phuc-pickleball-nhom-univi` | `6a02d3a7db38c7ff65f66f0d` | pickleball | Đồng phục CLB | Bài hỗ trợ | false | `/bai-viet/dong-phuc-pickleball-cho-cau-lac-bo` |
| 63 | `/bai-viet/dong-phuc-pickleball-univi-kho-thoang-3s-thiet-ke-doc-ban-tu-10-ao` | `6930f328d59dc8dab87c6904` | pickleball | Đồng phục CLB | Bài hỗ trợ | false | `/bai-viet/dong-phuc-pickleball-cho-cau-lac-bo` |
| 64 | `/bai-viet/may-dong-phuc-pickleball-cho-clb-theo-yeu-cau-or-univi` | `6a2a2d3523a9b78c2df35db0` | pickleball | Đồng phục CLB | Bài hỗ trợ | false | `/bai-viet/dong-phuc-pickleball-cho-cau-lac-bo` |
| 65 | `/bai-viet/thiet-ke-ao-pickleball-theo-mau-va-logo-clb-dong-bo` | `6ac9997a607d267accc1ba2b` | pickleball | Đồng phục CLB | Bài hỗ trợ | false | `/bai-viet/dong-phuc-pickleball-cho-cau-lac-bo` |
| 66 | `/bai-viet/10-mau-ao-dong-phuc-pickleball-dep-nam-2026` | `6a25766e4c9a04bb234b9dff` | pickleball | Mẫu & quần áo Pickleball | Sub-pillar | false | `/dong-phuc-pickleball` |
| 67 | `/bai-viet/ao-pickleball-8-tieu-chi-lua-chon-cho-nguoi-choi-2026` | `6a46854d5a132caf87543af1` | pickleball | Mẫu & quần áo Pickleball | Bài hỗ trợ | false | `/bai-viet/10-mau-ao-dong-phuc-pickleball-dep-nam-2026` |
| 68 | `/bai-viet/quan-ao-pickleball-2026-chon-sao-cho-dung-khi-ra-san` | `6a4747e85a132caf87544e3a` | pickleball | Mẫu & quần áo Pickleball | Bài hỗ trợ | false | `/bai-viet/10-mau-ao-dong-phuc-pickleball-dep-nam-2026` |
| 69 | `/bai-viet/quan-ao-pickleball-nu-mat-dep-but-pha-cung-univi` | `69f05bceb0089ec8f5aaa301` | pickleball | Mẫu & quần áo Pickleball | Bài hỗ trợ | false | `/bai-viet/10-mau-ao-dong-phuc-pickleball-dep-nam-2026` |
| 70 | `/bai-viet/ao-khoac-gio-univi-can-gio-chong-nang-thoang-khi` | `69f1d09db0089ec8f5aab07b` | the-thao-khac | Áo gió | Bài hỗ trợ | false | `/dong-phuc-ao-gio` |
| 71 | `/bai-viet/univi-dong-hanh-cung-kickfit-sports-tai-lion-championship` | `6aa3a2aa425646a234b64e05` | the-thao-khac | MMA | Case study | true | `/dong-phuc-mma` |
| 72 | `/bai-viet/dong-phuc-cong-ty-ght-group-or-univi` | `6ae1776177284c430d4e418b` | doanh-nghiep | Case study DN | Case study | true | `/dong-phuc-doanh-nghiep` |
| 73 | `/bai-viet/dong-phuc-cuu-ho-sun-world-ha-long` | `6adb409ae37a5c990a80a0b6` | doanh-nghiep | Case study DN | Case study | true | `/dong-phuc-doanh-nghiep` |
| 74 | `/bai-viet/dong-phuc-doanh-nghiep-psc-cars-giai-phap-dong-bo-cho-nhieu-vi-tri` | `6a9fbd8ab819ea0eca094ee3` | doanh-nghiep | Case study DN | Case study | true | `/dong-phuc-doanh-nghiep` |
| 75 | `/bai-viet/xuong-may-ao-polo-doanh-nghiep-nhan-bao-gia-tan-xuong` | `6a4373b5f33aaea3b0451c00` | doanh-nghiep | Polo | Bài hỗ trợ | false | `/dong-phuc-polo` |
| 76 | `/bai-viet/ao-tap-gym-duong-tran-univi` | `6aea02c7c8cd5c862b6bdcf6` | chat-lieu | Công nghệ may & in | Bài hỗ trợ | false | `/chat-lieu-vai` |
| 77 | `/bai-viet/vai-pique-the-thao-uni-cool-pique-mem-mat-co-gian` | `6ab957b4223ef0d5155dfb5f` | chat-lieu | Dòng vải | Bài hỗ trợ | false | `/chat-lieu-vai` |
| 78 | `/bai-viet/vai-quick-dry-la-gi-uni-quickdry-cho-dong-phuc-the-thao` | `6ab67551223ef0d5155d878f` | chat-lieu | Dòng vải | Bài hỗ trợ | false | `/chat-lieu-vai` |
| 79 | `/bai-viet/vai-super-cool-la-gi` | `6a27a8454c9a04bb234bdca8` | chat-lieu | Dòng vải | Bài hỗ trợ | false | `/chat-lieu-vai` |
| 80 | `/bai-viet/vai-super-cool-la-gi-cach-chon-cho-dong-phuc` | `6ab69bf1223ef0d5155d90b0` | chat-lieu | Dòng vải | Bài hỗ trợ | false | `/bai-viet/vai-super-cool-la-gi` |
| 81 | `/bai-viet/vai-the-thao-thoang-khi-uni-air` | `6ab92ae4223ef0d5155de194` | chat-lieu | Dòng vải | Bài hỗ trợ | false | `/chat-lieu-vai` |
| 82 | `/cong-nghe-uni-dry` | `69fd788fc01d0e7769d1a565` | chat-lieu | Dòng vải | Bài hỗ trợ | false | `/chat-lieu-vai` |
| 83 | `/bai-viet/cach-chon-mau-dong-phuc-theo-nhan-dien-thuong-hieu` | `6ab5e786223ef0d5155d7969` | chat-lieu | Màu & thiết kế | Bài hỗ trợ | false | `/bang-mau` |
| 84 | `/bai-viet/bao-gia-dong-phuc-the-thao-thang-102026` | `6abc61c1223ef0d5155e5bbd` | xuong-may | Báo giá chung | Bài hỗ trợ | false | `/xuong-may-dong-phuc-univi` |
| 85 | `/bai-viet/nguon-hang-dong-phuc-the-thao-si-7-tieu-chi-can-biet` | `6a43673df33aaea3b0450f25` | xuong-may | Đại lý & sỉ | Bài hỗ trợ | false | `/xuong-may-dong-phuc-univi` |
| 86 | `/bai-viet/phoi-ao-the-thao-gia-xuong` | `6ab94a8c223ef0d5155df0e2` | xuong-may | Đại lý & sỉ | Bài hỗ trợ | false | `/xuong-may-dong-phuc-univi` |
| 87 | `/bai-viet/xuong-may-dong-phuc-the-thao-univi-2000m2-tai-ha-noi` | `6a3bc95b6b1bf0299a859b22` | xuong-may | Năng lực xưởng | Bài hỗ trợ | false | `/xuong-may-dong-phuc-univi` |
| 88 | `/xuong-may-dong-phuc-univi` | `6a002351ed66e0ea91519cbf` | xuong-may | Pillar | Pillar | false | `/` |
| 89 | `/bai-viet/ao-choi-the-thao-khac-ao-bong-da-nhu-the-nao` | `6acb274a607d267accc2066d` | hub-the-thao | Hub | Bài hỗ trợ | false | `/dong-phuc-the-thao` |
| 90 | `/bai-viet/diem-danh-cac-chuoi-phong-tap-team-doi-nhom-da-lua-chon-dong-phuc-the-thao-univi` | `6a3ccd936b1bf0299a85b737` | hub-the-thao | Hub | Case tổng hợp | true | `/dong-phuc-the-thao` |
| 91 | `/bai-viet/dong-phuc-the-thao-chuyen-dung-hieu-suat-cao-tu-univi` | `69f74895abe2bfec750f3af1` | hub-the-thao | Hub | Bài hỗ trợ | false | `/dong-phuc-the-thao` |
| 92 | `/dong-phuc-the-thao-chuyen-dung-univi` | `69fceac3206586df3ec7d699` | hub-the-thao | Hub | Trùng hub | false | `/dong-phuc-the-thao` |
| 93 | `/dong-sang-lap-univi-sport-tran-hien` | `69fe8382717480c3236d4251` | none | Tin cậy | Trang tin cậy | false | `/` |

## 5. Bài chưa phân loại

| _id | URL | Trạng thái | Tiêu đề | Xử lý |
|---|---|---|---|---|
| `6acb5442607d267accc215d1` | `/bai-viet/quy-trinh-dat-dong-phuc-pilates-cho-studio` | **Nháp** | Quy trình đặt đồng phục Pilates cho Studio | Không ghi silo. Bài không có trong CSV và không được suy đoán. Từ 25/11 bài trả 404 công khai. Khi xuất bản, form dashboard **bắt buộc chọn silo** (bài đã bị chặn xuất bản nếu thiếu silo). |

## 6. Link sản phẩm: phân biệt "8 link" và "3 link /dong-phuc-pt"

Kiểm tra lại bằng HEAD request trên dongphucunivi.com ngày 25/11/2026. Chưa chạy script sửa link.

**3 link `/dong-phuc-pt` là một phần của 8 link, không phải nhóm riêng.**

| Nhóm | Số link | URL cũ đang dùng (live) | URL mới sẽ thay (live) | Sản phẩm |
|---|---|---|---|---|
| Super Cool | 5 | `/vai-super-cool-la-gi` → **301** tới `/bai-viet/vai-super-cool-la-gi` | `/bai-viet/vai-super-cool-la-gi` → **200** | dong-phuc-yoga-act1, dong-phuc-ag1-dai-tay, dong-phuc-gym-ag2-dai-tay, dong-phuc-yoga-act3, dong-phuc-pilates-plt03 |
| PT | 3 | `/dong-phuc-pt` → **404** | `/bai-viet/dong-phuc-pt-chuyen-nghiep-giai-phap-xay-dung-hinh-anh-huan-luyen-vien-hien-dai` → **200** | dong-phuc-ag1-dai-tay, dong-phuc-gym-ag2-dai-tay, dong-phuc-yoga-act3 |
| **Tổng** | **8** | | 8/8 đích trả 200 | 5 sản phẩm, tất cả trả 200 |

**Khác biệt:**
- **5 link Super Cool** hiện vẫn tới đúng trang, nhưng phải đi qua 1 lần 301. Sửa link chỉ giúp bỏ bước redirect.
- **3 link PT** hiện là **link hỏng thật** (404) trên site đang chạy. Code mới có redirect `/dong-phuc-pt` → bài PT, nên sau khi deploy chúng sẽ tự hết 404 kể cả chưa sửa link. Sửa link trong DB giúp trỏ thẳng tới đích mà không phụ thuộc redirect.

Việc sửa link là một bước **riêng**, cần duyệt riêng (xem mục 8, lệnh tuỳ chọn).

## 7. Rủi ro và phương án rollback

| Rủi ro | Mức | Giảm thiểu |
|---|---|---|
| Có người sửa bài trong dashboard giữa lúc kiểm tra backup và lúc ghi | Thấp | Chạy `verify-backup` **ngay trước** `--apply`. Điều kiện lọc "trường còn trống" chặn ghi đè. Nếu báo có bài đổi sau backup thì tạo backup mới rồi dry-run lại. |
| Ghi dở dang (mất kết nối) | Thấp | Log ghi rõ số đã ghi. Exit 2. Chạy lại lệnh `--apply` sẽ chỉ ghi phần thiếu (idempotent). |
| Site đang chạy (code cũ) bị ảnh hưởng | Rất thấp | Code đang chạy không đọc 5 trường mới, nên giao diện không đổi cho tới khi deploy. Mongoose mặc định `strict` chỉ bỏ qua trường lạ khi **ghi** qua model, không xoá trường có sẵn. |
| Admin sửa bài bằng dashboard cũ sau migration nhưng trước deploy | Thấp | Model cũ không có 5 trường silo. Lưu bài qua Mongoose (`post.save()`) chỉ cập nhật các trường đã thay đổi, không xoá trường silo. **Khuyến nghị:** hạn chế sửa bài trong khoảng giữa migration và deploy, và kiểm tra lại bằng dry-run (kỳ vọng `postsToWrite: 0`). |
| Phân loại sai theo CSV | Trung bình (do dữ liệu) | Giá trị lấy nguyên văn từ CSV đã duyệt. Có thể sửa từng bài trong dashboard sau khi deploy (form đã có các trường silo). |
| Deploy trước migration | Trung bình | Tab `/bai-viet?silo=…` và các khối silo trống, breadcrumb về "Bài viết". **Bắt buộc chạy migration trước khi deploy.** |

**Rollback (chọn 1):**
1. **Gỡ 5 trường của đúng 93 bài đã ghi.** Lấy `_id` từ `reports/silo-migration/<ts>-apply/applied-log.json` (`written[]._id`), rồi chạy:
   ```js
   db.posts.updateMany(
     { _id: { $in: [/* 93 _id từ applied-log.json */] } },
     { $unset: { silo: "", cluster: "", isCaseStudy: "", parentUrl: "", siloRole: "" } }
   )
   ```
   An toàn vì trước migration không bài nào có các trường này (dry-run: 0 bài có sẵn giá trị).
2. **Khôi phục toàn bộ collection** từ `backups/2026-11-24_16-11-27/posts.json` (EJSON canonical, đã xác minh sha256).
   - Đọc bằng `EJSON.parse` rồi `replaceOne({ _id }, doc)` cho từng document.
   - Cách này cũng xoá mọi chỉnh sửa khác phát sinh sau lúc backup, nên chỉ dùng khi cần.
   - Mình có thể viết script khôi phục khi anh/chị yêu cầu.

Không cần rollback code: migration không đổi code. Code trên nhánh chưa merge.

## 8. Các lệnh cần chạy (theo thứ tự, chờ duyệt)

Chạy tại thư mục gốc repo, trên nhánh `feat/silo-structure`, máy có `.env` chứa `MONGODB_URI` production.

```bash
# 1. Kiểm tra lại backup NGAY TRƯỚC khi ghi — phải in "BACKUP HỢP LỆ và trùng khớp DB hiện tại."
node scripts/verify-backup.cjs --dir=backups/2026-11-24_16-11-27

# 2. Dry-run lần cuối — phải thấy: matchedPosts 93, fieldsToWrite 465, conflicts 0, unclassifiedPosts 1
node scripts/silo-import.cjs

# 3. GHI DỮ LIỆU (bước cần duyệt)
node scripts/silo-import.cjs --apply --backup=backups/2026-11-24_16-11-27
#    Kỳ vọng: "ĐÃ GHI: matched 93, modified 93 / 93 lệnh. Đọc lại DB: 93/93 bài đúng kế hoạch."
#    Exit code 0. Nếu exit 2 → dừng, gửi mình applied-log.json.

# 4. Xác nhận sau khi ghi — kỳ vọng postsToWrite 0, fieldsToWrite 0, conflicts 0
node scripts/silo-import.cjs
```

Bước **tuỳ chọn, duyệt riêng** (sửa 54 link, gồm 8 link sản phẩm; dùng backup có products):
```bash
node scripts/verify-backup.cjs --dir=backups/2026-11-24_23-31-08 --require=posts,categoryarticles,products
node scripts/fix-internal-links.cjs --apply --backup=backups/2026-11-24_23-31-08
```

**Chưa làm trong hồ sơ này:** merge, deploy, purge Cloudflare. Sau migration, các bước đó vẫn chờ anh/chị duyệt riêng.
