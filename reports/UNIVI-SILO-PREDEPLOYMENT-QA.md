# UNIVI – Silo Architecture: Final Data Preparation & Pre-deployment QA

- **Ngày:** 25/11/2026
- **Nhánh:** `feat/silo-structure`
- **Phạm vi kiểm tra:** chạy `next build` + `next start` (production build trên máy local), DB production chỉ đọc.
- **Trạng thái:**
  - Chưa ghi gì vào MongoDB.
  - Chưa deploy.
  - Chưa merge nhánh.

## Tóm tắt

| Hạng mục | Kết quả |
|---|---|
| 1. Bài nháp công khai | ✅ Đã sửa. Bài nháp trả 404, không có trong sitemap, danh sách hay khối bài liên quan. Admin xem trước bằng `?preview=1` (không cache, noindex). |
| 2. 7 link 404 | ⏸ Chưa sửa. Báo cáo: `reports/UNIVI-BROKEN-LINKS-REVIEW.md` |
| 3. 8 link trong mô tả sản phẩm | ✅ Đã đưa vào phạm vi script và chạy dry-run. Cả 8 đích trả 200 và đúng nội dung. **Chưa ghi DB.** |
| 4. 6 redirect chờ gộp | ✅ Vẫn `enabled:false`. Cả 6 URL trả 200. |
| 5. Chuỗi 308 → 301 | ✅ URL cũ có dấu "/" cuối đi thẳng tới đích bằng 1 lần 301. Mọi redirect cố định đều là 301. Canonical không đổi. |
| 6. Silo the-thao-khac | ✅ Chỉ lấy bài cùng pillar. Không đủ thì hiển thị ít hơn, không mượn bài pillar khác. |
| 7. Ngoài phạm vi | Ghi nhận, không xử lý (CategoryDN, `/profile`, `/wishlist`). |
| 8. Backup & migration | ✅ Backup hợp lệ, trùng khớp từng document với DB hiện tại. Dry-run: 93 bài, 465 trường, 0 xung đột, chạy lại an toàn. **Chưa `--apply`.** |
| 9. QA | ✅ typecheck, build, routing, redirect, 404, canonical/robots, sitemap (223/223), logic bài liên quan. |

---

## 1. Bài nháp

**Rà soát logic published/draft:**

| Nơi | Trước | Sau |
|---|---|---|
| `/bai-viet/[slug]` | ❌ Bài nháp trả 200 | 404; admin xem được với `?preview=1` |
| `/[slug]` (bài cấp gốc) | ❌ Bài nháp trả 200 (truy vấn không lọc `isDraft`) | 404; admin xem được với `?preview=1` |
| `/bai-viet` (danh sách, tab silo) | ✅ đã lọc (`readAllPostsFromDb`) | không đổi |
| `sitemap-posts.xml` | ✅ đã lọc | không đổi |
| Khối "Bài cùng chủ đề", "Bài viết gần đây", pillar | ✅ đã lọc (`lib/siloPosts.js`, `siloPostsCore.isLinkable`) | không đổi |
| Trang tác giả, `/api/posts`, `/api/posts/featured`, `/api/authors/[slug]` | ✅ đã lọc / chỉ admin mới thấy nháp | không đổi |
| 301 "URL không chuẩn" (bài ở URL khác) | ✅ đã lọc nháp | không đổi |

**Preview:**
- Trước đây không có preview có xác thực. Link "Xem bài viết" trong dashboard mở thẳng URL công khai.
- Giờ link đó tự thêm `?preview=1` cho bài nháp.
- Server chỉ hiển thị bài nháp khi token NextAuth có `role=admin`.
- Phản hồi preview gửi `Cache-Control: private, no-store` và `robots: noindex, nofollow`.
- `middleware.ts` không gắn header cache công khai cho request có `?preview`, nên Cloudflare không lưu trang preview.
- Code: `lib/draftPreview.ts`.

**Dữ liệu:**
- Toàn DB có đúng 1 bài nháp: `/bai-viet/quy-trinh-dat-dong-phuc-pilates-cho-studio`.
- Bài vẫn nằm trong MongoDB, không bị xoá.

**Kiểm tra:**
- `/bai-viet/quy-trinh-dat-dong-phuc-pilates-cho-studio` → 404.
- Cùng URL với `?preview=1`, chưa đăng nhập → 404, header `private, no-store`.
- Sitemap không có bài này.

> Lưu ý: trang 404 của bài nháp vẫn được Cloudflare cache 300 giây như mọi trang khác. Sau khi xuất bản, có thể mất tối đa khoảng 5–10 phút trang mới hiện, hoặc purge cache để hiện ngay.

## 2. 7 link 404

Chưa sửa và chưa xoá. Chi tiết (nguồn, anchor, ngữ cảnh, ứng viên, đề xuất) nằm trong `reports/UNIVI-BROKEN-LINKS-REVIEW.md`.

## 3. Link trong mô tả sản phẩm

**Thay đổi trong `scripts/fix-internal-links.cjs`:**
- Thêm `products` vào phạm vi ghi.
- Chỉ thay link khi đích trả **HTTP 200 trên dongphucunivi.com**. Kiểm tra này bắt buộc khi `--apply`.
- Kiểm tra tự động: nội dung mới, khi bỏ giá trị mọi `href`, phải giống hệt nội dung cũ. Nếu khác, script dừng.
- Report có thêm cột anchor text và tiêu đề trang đích.
- Khi `--apply`:
  - Yêu cầu backup đã xác minh có **mọi** collection sẽ ghi.
  - Lưu `content-before.json`.
  - Ghi có điều kiện: content trong DB phải còn y như lúc đọc.
  - Sau khi ghi, đọc lại DB và xuất `after-report.csv` (kiểm tra content đúng kế hoạch, chỉ href thay đổi, link cũ đã hết).

**Dry-run** (`reports/internal-links/2026-11-24_23-32-46-dry-run/links-report.csv`, báo cáo TRƯỚC):

| Phạm vi | Link | Document |
|---|---|---|
| posts | 46 | 36 |
| products | 8 | 5 |
| **Tổng thay** | **54** | **41** |
| Chỉ báo cáo (404, mục 2) | 6 | 6 posts |

**8 link sản phẩm:**

| Sản phẩm | Anchor | Cũ (live) | Mới (live) | Trang đích |
|---|---|---|---|---|
| `/san-pham/dong-phuc-yoga-act1` | UNI SUPERCOOL | `/vai-super-cool-la-gi` (301) | `/bai-viet/vai-super-cool-la-gi` (200) | Vải Super Cool Là Gì? Cách Chọn Đúng Cho Đồng Phục |
| `/san-pham/dong-phuc-ag1-dai-tay` | đồng phục PT | `/dong-phuc-pt` (404 live) | `/bai-viet/dong-phuc-pt-chuyen-nghiep-…` (200) | Đồng phục PT chuyên nghiệp – Giải pháp… |
| `/san-pham/dong-phuc-ag1-dai-tay` | vải Super Cool | `/vai-super-cool-la-gi` (301) | `/bai-viet/vai-super-cool-la-gi` (200) | Vải Super Cool Là Gì?… |
| `/san-pham/dong-phuc-gym-ag2-dai-tay` | đồng phục PT | `/dong-phuc-pt` (404 live) | `/bai-viet/dong-phuc-pt-chuyen-nghiep-…` (200) | Đồng phục PT chuyên nghiệp… |
| `/san-pham/dong-phuc-gym-ag2-dai-tay` | vải Super Cool | `/vai-super-cool-la-gi` (301) | `/bai-viet/vai-super-cool-la-gi` (200) | Vải Super Cool Là Gì?… |
| `/san-pham/dong-phuc-yoga-act3` | UNI SUPERCOOL | `/vai-super-cool-la-gi` (301) | `/bai-viet/vai-super-cool-la-gi` (200) | Vải Super Cool Là Gì?… |
| `/san-pham/dong-phuc-yoga-act3` | đồng phục PT | `/dong-phuc-pt` (404 live) | `/bai-viet/dong-phuc-pt-chuyen-nghiep-…` (200) | Đồng phục PT chuyên nghiệp… |
| `/san-pham/dong-phuc-pilates-plt03` | UNI SUPERCOOL | `/vai-super-cool-la-gi` (301) | `/bai-viet/vai-super-cool-la-gi` (200) | Vải Super Cool Là Gì?… |

Nội dung tương đương: anchor text khớp đúng chủ đề trang đích (vải Super Cool, đồng phục PT). Cả hai đích là đích của redirect đã được duyệt ngày 24/11. `/dong-phuc-pt` hiện **404 trên live**, nên sửa 3 link PT này là sửa link hỏng thật.

## 4. 6 redirect chờ gộp

`lib/siloRedirects.js` giữ `enabled:false` cho cả 6 dòng. Cả 6 URL nguồn trả **200** trên production build:
- `/bai-viet/may-dong-phuc-phong-tap-gym-chuyen-nghiep-univi`
- `/bai-viet/dong-phuc-personal-trainer-chon-ao-phu-hop-cho-pt`
- `/bai-viet/ao-gym-nam-chuyen-dung`
- `/bai-viet/dong-phuc-yoga-mua-he-6-tieu-chi-cho-studio-nam-2026`
- `/bai-viet/may-dong-phuc-pickleball-cho-clb-theo-yeu-cau-or-univi`
- `/bai-viet/vai-super-cool-la-gi-cach-chon-cho-dong-phuc`

## 5. Trailing slash và 308 → 301

**Nguyên nhân:** Next.js tự 308 để bỏ dấu "/" cuối **trước** khi xét redirect trong `next.config.js`, nên `/dong-phuc-pt/` đi 308 rồi mới 301 (2 bước).

**Cách sửa:**
- `next.config.js`: `skipTrailingSlashRedirect: true`. Redirect trong config tự khớp cả biến thể có "/" và đi thẳng tới đích.
- `middleware.ts`: các URL còn lại có "/" cuối được 301 về bản không có "/", giữ nguyên query.
- Đổi các redirect cố định còn trả 308 sang 301:
  - `/bo-su-tam` trong `next.config.js`.
  - `?page=1` trên `/bai-viet`.
  - `/dong-phuc-doanh-nghiep/<slug>`.
  - `/dong-phuc-gym/<line>` và `/dong-phuc-gym/<line>/<collar>`.
- Canonical không đổi: vẫn là URL không có "/" cuối.

**Kết quả (curl, production build):**

| URL | Trước | Sau |
|---|---|---|
| `/dong-phuc-pt/` | 308 → 301 → đích (2 bước) | **301 → đích PT (1 bước)** |
| `/dong-phuc-yoga-pilates/` | 308 → 301 | **301 → `/dong-phuc-yoga`** |
| `/vai-super-cool-la-gi/` | 308 → 301 | **301 → `/bai-viet/vai-super-cool-la-gi`** |
| `/bo-su-tam`, `/bo-su-tam/` | 308 | **301 → `/bo-suu-tap`** |
| `/dong-phuc-gym/`, `/bai-viet/`, `/san-pham/…/` | 308 | **301 → bản không có "/"** |
| `/bai-viet/?silo=gym` | 308 | **301 → `/bai-viet?silo=gym`** (giữ query) |
| `/bai-viet?page=1` | 308 | **301 → `/bai-viet`** |
| `/dong-phuc-doanh-nghiep/polo` | 308 | **301 → `/dong-phuc-polo`** |

**Giới hạn còn lại:** URL **vừa** có "/" cuối **vừa** cần tra DB hoặc taxonomy mới biết đích vẫn đi 2 bước 301. Ví dụ: `/bai-viet/cong-nghe-uni-dry/` → `/bai-viet/cong-nghe-uni-dry` → `/cong-nghe-uni-dry`, và `/dong-phuc-doanh-nghiep/polo/`. Middleware chạy ở edge, không truy cập được DB. Đây là các biến thể hiếm, cả hai bước đều là 301, không có vòng lặp. `//path` (2 dấu "/") vẫn do Next tự 308, ngoài phạm vi.

## 6. Silo the-thao-khac

`lib/siloPostsCore.rankSameSilo`:
- Với the-thao-khac, chỉ lấy bài **cùng `parentUrl`** (cùng pillar).
- Thứ tự ưu tiên trong pillar: cùng cluster → sub-pillar → còn lại.
- Không đủ thì trả ít hơn.
- Bài đã phân loại nhưng chưa có bài cùng pillar: sidebar hiện "Bài cùng chủ đề" kèm link "Xem chủ đề <pillar> →". Không lấy "Bài viết gần đây" của chủ đề khác.
- Bài **chưa phân loại** giữ fallback "Bài viết gần đây" như cũ.

Kết quả xem trước (CSV ghép trong bộ nhớ, `node scripts/silo-preview.cjs`):

| Bài | Trước | Sau |
|---|---|---|
| `/bai-viet/univi-dong-hanh-cung-kickfit-sports-tai-lion-championship` (MMA) | 1 bài áo gió | 0 bài; link về `/dong-phuc-mma` |
| `/bai-viet/ao-khoac-gio-univi-can-gio-chong-nang-thoang-khi` (Áo gió) | 1 bài MMA | 0 bài; link về `/dong-phuc-ao-gio` |
| Pillar `/dong-phuc-mma`, `/dong-phuc-ao-gio` | đã lọc theo parentUrl | không đổi (1 bài mỗi pillar) |
| `/dong-phuc-golf-tennis`, `/dong-phuc-chay-bo` | không có bài | không hiện khối |

Silo khác (gym, yoga, pilates, pickleball, doanh-nghiep, chat-lieu, xuong-may, hub-the-thao) có 1 pillar mỗi silo nên logic không đổi.

## 8. Backup và migration

### Backup

| Thư mục | Collection | File / DB hiện tại | sha256 | EJSON đọc lại | Document đổi sau backup | Kết luận |
|---|---|---|---|---|---|---|
| `backups/2026-11-24_16-11-27` | posts | 94 / 94 | khớp | ✅ | 0 | ✅ |
| | categoryarticles | 0 / 0 | khớp | ✅ (`[]`) | 0 | ✅ collection rỗng thật |
| | categoryarticlesettings | 6 / 6 | khớp | ✅ | 0 | ✅ |
| `backups/2026-11-24_23-31-08` (mới, cho mục 3) | posts | 94 / 94 | khớp | ✅ | 0 | ✅ |
| | categoryarticles | 0 / 0 | khớp | ✅ | 0 | ✅ |
| | categoryarticlesettings | 6 / 6 | khớp | ✅ | 0 | ✅ |
| | products | 123 / 123 | khớp | ✅ | 0 | ✅ |

**Cách kiểm tra:** `scripts/verify-backup.cjs` (chỉ đọc DB).
- File tồn tại, không rỗng, sha256 khớp manifest, đọc lại được bằng EJSON canonical.
- Số document và `_id` khớp manifest và khớp DB hiện tại.
- So từng document file ↔ DB: 0 thay đổi kể từ lúc backup.
- Kết quả chi tiết: `backups/<thư-mục>/verify-*.json`.

**Lưu ý:**
- `categoryarticles` rỗng trong DB (0 document). Backup rỗng là đúng, không phải thiếu dữ liệu.
- Nội dung danh mục nằm trong code (JSX), không nằm trong DB.
- `backups/2026-11-24_16-10-33` là lần chạy thử đầu (chưa có categoryarticlesettings), không dùng.

### Dry-run migration (`reports/silo-migration/2026-11-24_23-35-24-dry-run/`)

| Chỉ số | Giá trị |
|---|---|
| Bài trong DB | 94 |
| Dòng CSV | 131 = 93 bài + 3 dòng alias redirect `enable_now` (bỏ qua) + 35 trang code / danh mục |
| Bài khớp CSV / sẽ ghi | **93 / 93** |
| Trường sẽ ghi | **465** (5 trường × 93) |
| Xung đột | 0 |
| Bài chưa phân loại | **1** (bài nháp `/bai-viet/quy-trinh-dat-dong-phuc-pilates-cho-studio`) |
| Dòng CSV không khớp bài / sai vị trí | 0 / 0 |
| Cảnh báo parentUrl | 0 |
| Trùng URL công khai | 0 |
| **Idempotent** | Giả lập sau khi ghi: lần chạy thứ 2 còn **0 trường, 0 xung đột** ✅ |

**Phân bố 93 bài theo silo:**

| Silo | Số bài |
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

Case study: 16 bài.

**Vì sao chạy lại an toàn:**
1. Chỉ `$set` các trường đang trống.
2. Mỗi lệnh `updateOne` có điều kiện "trường còn trống", nên chạy `--apply` lần 2 sẽ match 0.
3. Giá trị khác CSV được báo là xung đột, không bao giờ ghi đè.
4. `--apply` kiểm tra sha256 của `posts.json` và số bài khớp DB trước khi ghi.

## 9. QA tổng (production build trên máy local)

| Kiểm tra | Kết quả |
|---|---|
| `tsc --noEmit` | ✅ 0 lỗi |
| `next build` | ✅ thành công |
| ESLint (file sửa trong đợt này; `npm run lint` hỏng với Next 16 nên dùng config tạm ngoài repo) | 1 lỗi có sẵn từ master (`useMemo` gọi có điều kiện ở `pages/bai-viet/[slug].tsx`), 0 lỗi mới |
| Redirect bật (4) + redirect cũ | ✅ 301, 1 bước, đích 200 |
| 6 redirect chờ gộp | ✅ 200 (không redirect) |
| 404 | ✅ Slug không tồn tại, bài nháp, `?silo=abc`, `?case=2`, `?page=99`, `?page=abc`, sản phẩm không tồn tại đều trả 404 |
| Routing 200 | ✅ `/`, `/bai-viet` (+ `?silo=gym`, `?case=1`, `?page=2`), 11 pillar/hub, `/xuong-may-dong-phuc-univi`, `/cong-nghe-uni-dry`, API, sitemap, robots |
| Robots/canonical trang lọc | ✅ `?silo=…`, `?case=1`, `?silo=…&case=1`: `noindex, follow` + canonical `/bai-viet`. `?page=2`: index + canonical tự trỏ. `/dong-phuc-gym?sort=…`: noindex + canonical `/dong-phuc-gym` |
| `/dong-phuc-ao-thun` | ✅ `noindex, follow`, không có trong sitemap |
| Sitemap | ✅ 5 sitemap con, 223 URL, 0 trùng; 223/223 trả 200, index, canonical trỏ chính nó; không có bài nháp / ao-thun; posts = 93 (= 94 − 1 nháp) |
| Breadcrumb | ✅ Bài (chưa có silo trong DB): Trang chủ › Bài viết › Tiêu đề. Sản phẩm: Trang chủ › Đồng phục thể thao › Đồng phục Yoga › SP. Không còn "/" thừa |
| Logic bài liên quan, 9 silo | ✅ Đúng thứ tự cluster → sub-pillar. the-thao-khac không trộn pillar (xem mục 6) |
| Cache | ✅ Trang thường `public, s-maxage=300`; `?preview` → `private, no-store` |

**Chưa kiểm tra được trước khi chạy migration:** khối silo hiển thị thật trên trang (tab `/bai-viet?silo=gym` có bài, breadcrumb theo pillar, "Thuộc chủ đề"). DB chưa có trường silo, nên logic chỉ được kiểm tra bằng bản xem trước dùng cùng module `lib/siloPostsCore.js`. Cần chạy lại phần kiểm tra này sau migration.

---

## Thứ tự triển khai đề xuất (chờ duyệt)

1. Kiểm tra lại backup ngay trước khi ghi. Nếu có ai sửa bài sau 24/11, script sẽ báo "đổi sau backup"; khi đó tạo backup mới.
   ```
   node scripts/verify-backup.cjs --dir=backups/2026-11-24_16-11-27
   ```
2. Ghi silo cho 93 bài:
   ```
   node scripts/silo-import.cjs --apply --backup=backups/2026-11-24_16-11-27
   ```
   Kỳ vọng: matched 93, modified 93. Log: `reports/silo-migration/<ts>-apply/applied-log.json`.
3. Chạy dry-run lần nữa để xác nhận idempotent. Kỳ vọng `postsToWrite: 0`.
   ```
   node scripts/silo-import.cjs
   ```
4. *(Duyệt riêng)* Sửa 54 link (posts + 8 link sản phẩm):
   ```
   node scripts/fix-internal-links.cjs --apply --backup=backups/2026-11-24_23-31-08
   ```
5. Merge `feat/silo-structure`, deploy, purge cache Cloudflare.
6. Kiểm tra lại trên live: tab silo, breadcrumb pillar, "Bài cùng chủ đề", redirect, sitemap.

**Lý do phải migration trước, deploy sau:**
- Code cũ bỏ qua các trường mới, nên ghi DB trước không ảnh hưởng site đang chạy.
- Nếu deploy trước khi có dữ liệu, các tab và khối silo sẽ trống.

**Khôi phục nếu cần:**
- Migration chỉ thêm 5 trường. Có thể `$unset` theo `applied-log.json`, hoặc khôi phục toàn bộ `posts.json` từ backup.
- Sửa link: dùng `content-before.json`.
