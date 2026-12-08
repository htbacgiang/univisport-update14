# UNIVI BUSINESS TRUTH REGISTER

**Phiên bản:** v0.1 (bản nháp, chưa được duyệt)
**Ngày lập:** 21/11/2026
**Đầu vào:** báo cáo Business SEO Foundation Audit 20/11/2026 (`reports/business-seo-foundation-2026-11-20/`); `docs/knowledge/` 00, 01, 02, 03, 04, 05, 08, 09, 10, 12, 13, 17, 18, 19, 26, 27, 28, 31, 35, 36, 37; code local (`lib/companyInfo.ts`, `pages/_app.js`, `lib/knowledgeBase.ts`, `pages/api/ai/generate.ts`, các trang chính sách và pillar); các quyết định đã ghi nhận trong những phiên làm việc trước (có ghi ngày).
**File đi kèm:** `UNIVI-CONFLICT-REGISTER.md`. Mã `CF-xx` trong file này trỏ sang file đó.

> **File này không phải nguồn quyết định.** Theo `docs/knowledge/00` §2, thứ bậc cao nhất vẫn là cột "Quyết định" trong `27-can-xac-minh.md`, và cột đó hiện **trống cả 25 dòng**. Register này chỉ gom và phân loại dữ liệu đang có. Không mục nào ở đây được coi là đã duyệt chỉ vì nằm trong file này.

---

## 0. Cách đọc

### 0.1. Loại thông tin

| Loại | Nghĩa |
|---|---|
| **FACT** | Dữ kiện mô tả thực tế, có ít nhất một nguồn nội bộ ghi nhận. FACT vẫn có thể chưa được xác minh với nguồn độc lập. |
| **DECISION** | Lựa chọn do người có thẩm quyền đưa ra, như cách gọi tên, quy tắc ngôn ngữ, con số được phép công bố. DECISION không chứng minh điều gì là đúng; nó chỉ quy định cách dùng. |
| **HYPOTHESIS** | Nhận định hoặc giả định chưa kiểm chứng, gồm cả nhận định chiến lược và các con số chỉ có trong tài liệu nghiên cứu. |

### 0.2. Trạng thái xác minh

| Trạng thái | Nghĩa |
|---|---|
| **APPROVED** | Có quyết định của người có thẩm quyền, ghi được ngày và người duyệt. Lưu ý: **chưa mục APPROVED nào được ghi vào `27-can-xac-minh.md`.** |
| **CONSISTENT** | Code và tài liệu chuẩn nội bộ khớp nhau. Chưa đối chiếu nguồn bên ngoài như Cổng ĐKKD, chứng thư hay ảnh có ngày chụp. |
| **CONFLICT** | Các nguồn ghi giá trị khác nhau. Không chọn giá trị; xem `CF-xx`. |
| **PENDING** | Chưa có quyết định hoặc chưa có bằng chứng. Không dùng ra bên ngoài. |
| **DEPRECATED** | Giá trị cũ đã bị thay. Giữ lại để truy vết và nhận diện khi AI hoặc người viết lặp lại. Không dùng. |

### 0.3. Các cột khác

- **Last verified**: ngày gần nhất giá trị được đối chiếu. "21/11/2026 (nội bộ)" nghĩa là hôm nay chỉ so tài liệu với code local. Lần này **không crawl site live, không tra Cổng ĐKKD, không mở lại PDF hồ sơ năng lực**.
- **Decision owner**: người được ghi nhận đã quyết. Nếu chưa có ai, cột ghi vai trò **đề xuất**, đánh dấu *(đề xuất)*. Đề xuất này cũng cần được xác nhận.
- Theo cách gọi trong `docs/knowledge`, "anh" là người phụ trách marketing và chủ dự án website.

### 0.4. Tóm tắt nhanh

| Nhóm | Mã | Số mục |
|---|---|---:|
| 1. Brand identity | B-01 → B-22 | 22 |
| 2. Legal | L-01 → L-14 | 14 |
| 3. Production | P-01 → P-18 | 18 |
| 4. Products & technology | T-01 → T-22 | 22 |
| 5. Commercial policies | C-01 → C-14 | 14 |
| 6. Customers & case studies | K-01 → K-14 | 14 |
| 7. Brand claims | CL-01 → CL-22 | 22 |

Ba điểm cần biết ngay:
- **Nhóm 5 (thương mại) không có mục nào đã duyệt.** MOQ, tiến độ, đặt cọc và bảo hành đều đang mâu thuẫn trên chính website.
- Các mục đã duyệt hầu hết là quy tắc ngôn ngữ (Phase 2) và những gì chốt trong tháng 11. Danh sách ở §9.
- Không có dữ kiện pháp lý nào được đối chiếu với nguồn độc lập.

---

## 1. BRAND IDENTITY

| ID | Hạng mục | Value | Loại | Source | Status | Last verified | Decision owner | Notes |
|---|---|---|---|---|---|---|---|---|
| B-01 | Tên thương hiệu dùng trên website | **Đồng Phục Univi** | FACT (cách dùng hiện tại) | `companyInfo.name`; `_app.js:85` (schema `name`); 01 §1; footer | CONSISTENT | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | Nhất quán về cách dùng. Chưa có quyết định đây là **tên entity chính** trong kiến trúc thương hiệu. Xem CF-01. |
| B-02 | Cách viết trong bài | "Đồng phục Univi" hoặc "Univi" | DECISION | 01 §1 | CONSISTENT | 21/11/2026 (nội bộ) | Anh (marketing), theo 01 | — |
| B-03 | `brandName` trong code | **Univi Uniform** | FACT (giá trị trong code) | `companyInfo.brandName`; `_app.js:87` (alternateName) | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | Theo 01 §3, "Univi Uniform" là tên **dòng đồng phục doanh nghiệp** trong hệ sinh thái. Dùng nó làm brandName của toàn site làm hai tên đè lên nhau. CF-01. |
| B-04 | Tên dòng thể thao | **Univi Sport** | FACT | 01 §1, §3; `/gioi-thieu` "Đồng Phục Univi (Univi Sport)"; chức danh founder | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | Chưa chốt "Univi Sport" là dòng con hay tên khác của chính "Đồng Phục Univi". CF-01. |
| B-05 | Tên tiếng Anh | **UNIVI SPORTS UNIFORM** | FACT | 01 §1; phần "Tư liệu gốc" của 01 và 02; khối liên hệ trong DirectPost (matcher ở `DirectPostView.tsx`) | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | Đây là tên thứ 5 đang lưu hành. CF-01. |
| B-06 | Các tên thay thế trong schema | `alternateName`: "Univi", "Univi Sport", "Univi Uniform" | FACT (code) | `_app.js:87` | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH + SEO | Phụ thuộc quyết định ở CF-01. |
| B-07 | Tên truyền thông của 2S | "Smart Sport Uniform" = cùng giải pháp 2S Uniform | DECISION | 10 §1 | CONSISTENT | 21/11/2026 (nội bộ) | Anh (marketing), theo 10 | Trong bài dùng "Giải pháp 2S Uniform"; "Smart Sport Uniform" chỉ nhắc một lần. |
| B-08 | Hệ sinh thái Univi | Sport · Elegant · Office · Kids · Underwear · Uniform | FACT (theo tài liệu) | 01 §3; `CapabilityProfileText.jsx` | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | Có trong tài liệu, nhưng chưa xác nhận dòng nào đang hoạt động thật, dòng nào mới là định hướng. |
| B-09 | Quan hệ thương hiệu ↔ pháp nhân | Footer: thương hiệu "thuộc Công ty CP Tập đoàn Unicore Holdings" (sửa 14/11). Schema: gán `legalName` = Unicore cho chính entity "Đồng Phục Univi", không có `parentOrganization`. 01 §2: Unicore là "doanh nghiệp sở hữu". | FACT (nhiều cách thể hiện) | footer; `_app.js:86`; 01 §2 | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH + pháp chế | Schema đang nói Univi **chính là** Unicore; footer và 01 nói Univi **thuộc** Unicore. CF-02. |
| B-10 | Slogan | **YOUR UNIFORM, YOUR BRAND!** | FACT | `companyInfo.slogan`; 01 §1 ("có dấu chấm than, theo website") | CONFLICT (nhỏ) | 21/11/2026 (nội bộ) | Anh (marketing), theo 01 | Phần "Tư liệu gốc" của 01 và 02 viết không có "!". CF-26. |
| B-11 | Câu định vị | "Đồng Phục Univi là đơn vị TIÊN PHONG cung cấp giải pháp đồng phục thể thao chuyên nghiệp cho các chuỗi phòng tập và các đội nhóm tập Gym, Fitness, Pickleball, Yoga, Running, Pilates, MMA... tại Việt Nam." | DECISION | 02 §1; `/gioi-thieu`; các pillar | APPROVED (giữ nguyên văn), riêng chữ TIÊN PHONG thì PENDING căn cứ pháp lý | 08/11/2026 | Anh (marketing), quyết định giữ nguyên văn ngày 08/11 | Câu chữ đã chốt. **Căn cứ pháp lý cho chữ TIÊN PHONG chưa có** (27 #11). Code đang có biến thể "định hướng TIÊN PHONG", "là TIÊN PHONG cung…". CF-17. |
| B-12 | Mục đích (Purpose) | "Đưa chất lượng quốc tế đến tầm tay người Việt." | DECISION | 01 §6 ("Phase 2 – bản chính thức") | CONSISTENT | 21/11/2026 (nội bộ) | Ghi nhận trong Phase 2 (doc 37); người duyệt chưa ghi tên | — |
| B-13 | Sứ mệnh | Lắng nghe bài toán thật của khách hàng, nghiên cứu sâu chất liệu chuyên dụng để người tập luyện và tổ chức thể thao tiếp cận trang phục chất lượng quốc tế với giá phù hợp người Việt | DECISION | 01 §6 | CONSISTENT | 21/11/2026 (nội bộ) | Như B-12 | — |
| B-14 | Giá trị cốt lõi | Chân thành · Trách nhiệm · Kỷ luật · Sáng tạo · Quyết liệt | FACT | 01 §5 | CONFLICT (nhỏ) | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | Phần "Tư liệu gốc" của 01 có bộ khác: Nghiên cứu · Chuyên dụng · Chất lượng · Trải nghiệm · Đồng hành. CF-25. |
| B-15 | Màu thương hiệu | #105d97 (xanh chủ đạo), navy, trắng; nhấn phụ xanh lá | FACT | 01 §1 | CONSISTENT | 21/11/2026 (nội bộ) | Anh (marketing) | — |
| B-16 | Mô hình kinh doanh | B2B. Có phục vụ "B2C nhóm nhỏ" (HLV, đội nhóm đặt theo nhóm, có nhận diện chung). Không bán lẻ đơn chiếc. | DECISION | 02 §3 (M4); 08 §2; 37 | APPROVED | 21/11/2026 (nội bộ) | Quy tắc M4, Phase 2 | — |
| B-17 | Quy tắc định vị M1–M3 | M1: không dùng "số 1/dẫn đầu/hàng đầu". M2: không định nghĩa Univi là "xưởng may". M3: trục so sánh là chi phí sử dụng, không "gấp đôi chất lượng, nửa giá". | DECISION | 02 §3 | APPROVED | 21/11/2026 (nội bộ) | Phase 2 | Website còn chỗ trái M2 (title trang chủ, schema description). CF-29. |
| B-18 | Lịch sử phát triển | 2017 thành lập tại Hà Đông, xưởng đầu tiên ở Sóc Sơn, làm đồng phục doanh nghiệp → 2020–2021 khẳng định vị trí ở mảng doanh nghiệp, sự kiện → 2023–2025 chuyển sang đồng phục thể thao → 3/2026 chuyển đổi thành Unicore Holdings | FACT | 01 §4 | PENDING (phần Sóc Sơn) | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | Xưởng Sóc Sơn mới chỉ có trong 01 và nằm trong 27 #6 (câu Q2 gửi BĐH ngày 08/11, chưa có trả lời). |
| B-19 | Founder | **Trần Hiền**, chức danh "Co-Founder Univi Sport", tốt nghiệp ĐH Dược Hà Nội năm 2016, xuất thân dược sĩ | FACT + DECISION (chức danh) | `companyInfo.founder`; DB `authors.tran-hien` (15/11); 26 §1; bài `/dong-sang-lap-univi-sport-tran-hien` | APPROVED (chức danh) | 15/11/2026 | Anh (marketing), duyệt ghi DB ngày 15/11 | Các chức danh cũ "Đồng sáng lập & CEO", "Founder Univi Sport", "Đồng Sáng Lập" đã bị thay. CF-21. Bản bio mở rộng (09/11) chưa duyệt. |
| B-20 | Domain chính | https://dongphucunivi.com | FACT | `companyInfo.website` | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| B-21 | Domain phụ | https://dongphucunivi.vn, chưa rõ vai trò | FACT (tồn tại), vai trò PENDING | 01 §7; 17 §4; 27 #13 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH + SEO | CF-27. |
| B-22 | Hồ sơ mạng xã hội | FB /Dongphucunivi · YT @dongphucunivi · TikTok @dongphucunivi · LinkedIn /company/univi-uniform · Instagram /dongphucunivi · Zalo 0834204999 | FACT + DECISION (TikTok) | `companyInfo.social`; schema `sameAs` | APPROVED (TikTok, ngày 14/11); phần còn lại CONSISTENT | 14/11/2026 | Anh (marketing), chốt TikTok ngày 14/11 | 01 §7 vẫn ghi hai handle TikTok kèm [CẦN XÁC MINH]. CF-23. Trang LinkedIn dùng slug "univi-uniform", liên quan CF-01. Instagram chưa có trong 01. |

**Mục còn mở thêm:** vai trò của "Hữu Trung" trong video cũ (27 #21), PENDING. Decision owner *(đề xuất)*: anh (marketing).

---

## 2. LEGAL INFORMATION

| ID | Hạng mục | Value | Loại | Source | Status | Last verified | Decision owner | Notes |
|---|---|---|---|---|---|---|---|---|
| L-01 | Pháp nhân sở hữu | **Công ty Cổ phần Tập đoàn Unicore Holdings** | FACT | `companyInfo.legalName`; 01 §2 ("theo website"); footer | CONSISTENT, **chưa đối chiếu ĐKKD** | 21/11/2026 (nội bộ) | *(đề xuất)* pháp chế / kế toán | Cần đối chiếu Cổng thông tin quốc gia về đăng ký doanh nghiệp. |
| L-02 | Mã số thuế | **0111401705** | FACT | `companyInfo.taxCode`; 01 §2; footer | CONSISTENT, **chưa đối chiếu ĐKKD** | 21/11/2026 (nội bộ) | *(đề xuất)* pháp chế / kế toán | Chưa rõ MST này được cấp cho pháp nhân mới hay giữ từ Bảo Phong Evenes. Không suy diễn. Câu hỏi nằm ở CF-02. |
| L-03 | Pháp nhân tiền thân | Công ty TNHH Bảo Phong Evenes, thành lập 7/2017; chuyển đổi thành Unicore Holdings từ 3/2026 | FACT | 01 §2, §4; 36 §1.1 | CONSISTENT | 21/11/2026 (nội bộ) | *(đề xuất)* pháp chế | Hồ sơ năng lực PDF vẫn ghi Bảo Phong Evenes. CF-28. |
| L-04 | Năm thành lập (brand) | **2017** | FACT | `companyInfo.foundingYear`; schema `foundingDate`; `/gioi-thieu`; 01 | CONSISTENT | 21/11/2026 (nội bộ) | — | Schema đặt `foundingDate` 2017 vào cùng entity có `legalName` là Unicore Holdings, pháp nhân hình thành 3/2026. Hai ý này cần tách khi xử lý CF-02. |
| L-05 | Văn phòng giao dịch | Nhà D14, ngõ 180 đường Thanh Bình, phường Hà Đông, thành phố Hà Nội | FACT | `companyInfo.office`; 01 §7; footer | CONSISTENT | 21/11/2026 (nội bộ) | — | Đã theo tên đơn vị hành chính mới ("phường Hà Đông"). Mã bưu chính 100000 là mã chung của Hà Nội. |
| L-06 | Tọa độ văn phòng | 20.9832437, 105.7788691 | FACT (code) | `companyInfo.office.geo` | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* marketing | Chưa đối chiếu Google Business Profile. |
| L-07 | Địa chỉ xưởng | "Phường Chương Mỹ, Thành phố Hà Nội", **không có số nhà hay đường** | FACT (code) + DECISION (địa điểm) | `companyInfo.factory` | CONFLICT | 21/11/2026 (nội bộ) | BĐH (địa điểm, xem P-01) | Tài liệu khác ghi Đan Phượng, Sóc Sơn, Hải Dương. Chữ "phường" là câu Q3 chưa có trả lời. CF-03. |
| L-08 | Hotline | 0834.204.999 | FACT | `companyInfo.hotline`; 01 §7 | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| L-09 | Số kinh doanh | 0961.567.997 | FACT | `companyInfo.salesPhone`; 01 §7 | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| L-10 | Zalo | 0834.204.999 | FACT | `companyInfo.social.zalo`; 01 §7 | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| L-11 | Email công khai | dongphucunivi@gmail.com | FACT (tồn tại), DECISION công bố thì PENDING | `companyInfo.email` (footer dùng mailto); schema cố ý bỏ email; 01 §7 [CẦN XÁC MINH]; 27 #15 | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* anh (marketing) | CF-22. |
| L-12 | Giờ làm việc | **08:00–18:00, Thứ 2 – Thứ 7; Chủ nhật nghỉ** | DECISION | `companyInfo.workingHours` (ghi chú "Chốt 09/11/2026"); schema `openingHoursSpecification` | APPROVED | 09/11/2026 | Anh (marketing), chốt 09/11, xác nhận lại 14/11 | 01 §7 vẫn ghi "Thứ 2 – Chủ nhật" và gắn [FACT]. CF-08. |
| L-13 | Hóa đơn VAT | Có xuất hóa đơn VAT | FACT | 19 §4 ("FACT theo faq-database"); 17 §7 | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| L-14 | Tài khoản ngân hàng công khai | 01 có cam kết "tài khoản ngân hàng công khai", nhưng **không tài liệu nào ghi số tài khoản** | FACT (cam kết), giá trị PENDING | 01 "Cam kết của Univi" #1; 28 §4 ("chỉ dùng tài khoản chính thức do Univi cung cấp") | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* kế toán | Không tự tạo thông tin tài khoản (28 §7). |

---

## 3. PRODUCTION CAPABILITY

| ID | Hạng mục | Value | Loại | Source | Status | Last verified | Decision owner | Notes |
|---|---|---|---|---|---|---|---|---|
| P-01 | Địa điểm xưởng chính | **Chương Mỹ, Hà Nội** | DECISION | `companyInfo.factory`; `/gioi-thieu`; bài founder (DB); `lib/knowledgeBase.ts:178`; ghi chú code "BĐH duyệt" | APPROVED cho việc công bố; tài liệu nguồn CONFLICT | 08/11/2026 | BĐH Univi (duyệt công bố 08/11) | 01 §7, 02 (USP 02), 09, 36, PDF vẫn ghi Đan Phượng. 36 còn xếp "Đan Phượng" vào mục "Đã được chứng minh". CF-03. |
| P-02 | Xưởng đầu tiên | Sóc Sơn (2017) | FACT (theo 01) | 01 §4 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | Câu Q2 gửi BĐH ngày 08/11, chưa có trả lời. |
| P-03 | Phân xưởng | "Phân xưởng số 03 tại Hải Dương" | FACT (theo 01, 03, 36) | 01 §7; 03 §1; 36 §6 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH + sản xuất | Trang `/gioi-thieu` hiện tại không còn nhắc. Hải Dương đã sáp nhập vào Hải Phòng nên tên hành chính cần cập nhật. Chữ "số 03" **không đủ** để kết luận có 3 xưởng; tổng số xưởng PENDING (03 §1). |
| P-04 | Diện tích xưởng chính | **khoảng 2.000 m²** | DECISION (con số được công bố) | `companyInfo.factory.area`; `/gioi-thieu` | APPROVED | 08/11/2026 | BĐH Univi | BĐH duyệt cách viết **"khoảng"**. Nhiều pillar vẫn viết "2.000 m²" không có "khoảng", có nơi kèm câu "năng lực thương mại được xác nhận". Bản cũ "trên 2.000m²" (01 gốc). Con số "1.000m²" bị loại (09). CF-12. |
| P-05 | Công suất | **khoảng 100.000 sản phẩm/tháng** | DECISION | `companyInfo.factory.capacity`; `/gioi-thieu` | APPROVED | 08/11/2026 | BĐH Univi | PDF ghi "trên 4.000 sản phẩm/ngày", 03 coi là "tương đương". Bản cũ "gần 100.000" (01 gốc). Con số "50.000" bị loại (09). CF-12. |
| P-06 | Nhân sự may | 100+ thợ · gần 100 công nhân · khoảng 100 thợ | FACT, chưa thống nhất | 03 §1; PDF; 36 §6; `CapabilityProfileText.jsx`; `/giai-phap-2s` ("100+ thợ") | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* trưởng sản xuất → BĐH | 27 #7. 03 tạm viết "khoảng 100 thợ lành nghề". `/giai-phap-2s` (code) vẫn ghi "100+". CF-09. |
| P-07 | Máy móc | Máy 4 kim 6 chỉ (03 §4) · máy cắt tự động chuyên dụng nhập khẩu (PDF) · máy cắt laser, dây chuyền may công nghệ Nhật Bản, máy in PET, máy thêu (36 §6). **Không nguồn nào có số lượng, model hay năm đầu tư.** | FACT (liệt kê) | 03; PDF qua 03; 36 | PENDING (bằng chứng) | 21/11/2026 (nội bộ) | *(đề xuất)* trưởng sản xuất | Dùng được ở mức mô tả loại máy theo 03. "Công nghệ Nhật Bản" và "nhập khẩu" chưa có bằng chứng. |
| P-08 | Các bộ phận khối sản xuất | Điều phối · Kho · Cắt · May · In/Ép · Hoàn thiện · Mẫu và Kỹ thuật · QC | FACT | 03 §2 (theo PDF) | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| P-09 | Quy trình sản xuất | Lên đơn theo maket đã duyệt → lấy vải, nguyên phụ liệu → cắt → may → in/thêu → là, đóng gói, giao hàng. QC kiểm từ bán thành phẩm đến thành phẩm. | FACT | 03 §3; `/gioi-thieu` | CONSISTENT | 21/11/2026 (nội bộ) | — | Báo cáo 20/11 viết gộp thành "Thiết kế → rập/mẫu → cắt → may → in/thêu → QC → đóng gói". Nội dung tương đương, không mâu thuẫn. |
| P-10 | Quy trình lên mẫu | 5 bước: lên ý tưởng → thiết kế mockup → chọn nguyên phụ liệu → sản xuất → kiểm tra, khách duyệt áo mẫu | FACT | 19 §1 (theo `/gioi-thieu`) | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| P-11 | Quy trình đặt hàng | 4 bước: trao đổi nhu cầu → xác nhận thiết kế và đặt cọc → sản xuất → nhận hàng, thanh toán phần còn lại. `/huong-dan-dat-hang` dùng 5 bước. | FACT | 28 §2; `pages/huong-dan-dat-hang.jsx` | CONSISTENT (về trình tự) | 21/11/2026 (nội bộ) | — | Số bước khác nhau nhưng trình tự không mâu thuẫn. Riêng tỷ lệ cọc thì mâu thuẫn, xem C-05. |
| P-12 | Công nghệ in, trang trí | In PET (DTF) chuyển nhiệt · Decal PU · In chuyển nhiệt (sublimation) · In nổi silicone/TPU · Thêu | FACT | 03 §5 | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| P-13 | Kiểm soát chất lượng đầu ra | PDF ghi "kiểm soát chất lượng 100% đầu ra" | FACT (theo PDF) | 03 (tư liệu PDF) | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* trưởng QC | Bản HTML hồ sơ năng lực (09/11) cố ý không dùng "100%". |
| P-14 | An toàn lao động | An toàn điện, máy móc, hóa chất; bảo trì định kỳ; hóa chất niêm yết nguồn gốc; người lao động được trang bị bảo hộ | FACT | 03 §6 (theo PDF) | CONSISTENT | 21/11/2026 (nội bộ) | — | Chưa có ảnh hay biên bản làm bằng chứng. |
| P-15 | Hệ thống quản trị | CRM và phần mềm quản trị nội bộ kết nối các bộ phận | FACT | 03 §2–3 | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| P-16 | R&D | Có đội R&D chuyên trách; **"hơn 2 năm" nghiên cứu chất liệu** | FACT | 03 §1 ("không dùng hơn 4 năm"); PDF; 37 | CONFLICT (nhỏ) | 21/11/2026 (nội bộ) | *(đề xuất)* founder | Từng có bản "hơn 4 năm". Cũng cần chốt mốc tính "hơn 2 năm" (từ năm nào). CF-30. |
| P-17 | Số năm kinh nghiệm | 9+ năm (03) · 9 năm (36) · `/gioi-thieu` tự tính bằng năm hiện tại − 2017 | FACT (suy từ 2017) | 03 §1; 36 §6; `pages/gioi-thieu` | CONFLICT (nhỏ) | 21/11/2026 (nội bộ) | *(đề xuất)* marketing | Con số viết cứng sẽ sai từ 2027. CF-24. |
| P-18 | Ảnh "Xưởng may Wego" trong PDF | Chưa rõ có phải xưởng của Univi | FACT (ảnh tồn tại) | 03 §6; 27 #22 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | Không dùng lại ảnh này khi chưa xác nhận. CF-28. |

**Bằng chứng còn thiếu cho nhóm 3:** ảnh hoặc video xưởng Chương Mỹ có ngày chụp; địa chỉ chi tiết của xưởng; danh sách máy; số nhân sự đã chốt; hồ sơ năng lực PDF phát hành lại.

---

## 4. PRODUCTS & TECHNOLOGY

### 4.1. Danh mục

| ID | Hạng mục | Value | Loại | Source | Status | Last verified | Decision owner | Notes |
|---|---|---|---|---|---|---|---|---|
| T-01 | Danh mục thể thao | Gym · Yoga · Pilates · Pickleball · Chạy bộ · MMA · Golf–Tennis · Áo gió | FACT | Báo cáo 20/11 §C; route danh mục; 18 | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| T-02 | Danh mục doanh nghiệp | Polo · Sơ mi · Vest công sở · Teambuilding · Bảo hộ lao động · Phụ kiện, quà tặng | FACT | 17 §1; route danh mục | CONSISTENT | 21/11/2026 (nội bộ) | — | 17 nhắc thêm "đồng phục khác" (trường học, gia đình, du lịch…), chưa có trang riêng. Route `/dong-phuc-ao-thun-doanh-nghiep` có thể là route mồ côi (báo cáo 20/11). |
| T-03 | Số sản phẩm trên website | 123 sản phẩm: 68 index, 55 noindex vì trống nội dung; giá = 0 ở toàn bộ 123 | FACT (snapshot DB) | Báo cáo 20/11 §A #17 (DB 09–12/11) | CONSISTENT (snapshot cũ) | 12/11/2026 | — | Đây là ảnh chụp DB, cần kiểm lại trước khi dùng. 55 sản phẩm noindex đều thuộc nhóm doanh nghiệp. |
| T-04 | Số mẫu thể thao trong knowledge | 59 mẫu: Gym 19, Yoga–Pilates 17, Pickleball 14, Golf–Tennis 5, Áo gió 4 | FACT | 18 §1 | CONSISTENT | 21/11/2026 (nội bộ) | — | Phạm vi khác T-03 (chỉ tính hàng thể thao), không phải mâu thuẫn. |
| T-05 | Giải pháp 2S Uniform | Staff Uniform + Student/Member Uniform; trang chính `/giai-phap-2s` | FACT | 10 | CONSISTENT | 21/11/2026 (nội bộ) | — | Báo cáo 20/11 (H6) ghi nhận trang này chưa có trong menu chính. |

### 4.2. Dòng vải và công nghệ

| ID | Hạng mục | Value | Loại | Source | Status | Last verified | Decision owner | Notes |
|---|---|---|---|---|---|---|---|---|
| T-06 | UNI QUICKDRY | Mã UNIA01 · 88% Polyester, 12% Elastane · 180 GSM · mỏng, mịn, co giãn, nhanh khô | FACT | 05 §1 (nguồn chuẩn, ưu tiên 3) | CONSISTENT | 21/11/2026 (nội bộ) | Cách viết tên: anh, chốt 14/11 | — |
| T-07 | UNI SUPERCOOL | Mã UNIA02 · 89% Polyamide, 11% Elastane · 180 GSM · mềm, mượt, mát, co giãn cao | FACT | 05 §1 | CONSISTENT | 21/11/2026 (nội bộ) | Cách viết tên: anh, chốt 14/11 | Từ khóa rời "vải Super Cool" được giữ có chủ đích trong bài (15/11). |
| T-08 | UNI AIR | Mã UNIA12 · 90% Polyester, 10% Elastane · 150 GSM · cấu trúc lỗ thoáng khí | FACT | 05 §1 | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| T-09 | UNI COOL PIQUÉ | Mã **UNIA114** · 86% Polyamide, 14% Elastane · 175 GSM · vải piqué | FACT + DECISION (mã) | 05 §1; ghi nhận chốt mã ngày 14/11 | APPROVED (mã) | 14/11/2026 | Anh (marketing), chốt 14/11 | Dòng 27 #3 và ghi chú trong 05 hiện ghi "UNIA114 (website) · UNIA114 (tài liệu)", tức hai vế giống nhau. **Giá trị mâu thuẫn ban đầu không còn trong tài liệu.** Bản sửa DB ngày 15/11 cho thấy giá trị cũ là "UNIA14". Đây là vấn đề lưu vết. CF-14. |
| T-10 | UNI ELITE | Mã UNIA11 · 93% Polyester, 7% Elastane · 170 GSM · họa tiết dệt bề mặt | FACT | 05 §1 | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| T-11 | Tỷ lệ elastane (spandex) | **7–14% tùy dòng vải** | FACT (theo bảng thông số) | 05 §6; DB sản phẩm (sửa 15/11) | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* R&D / founder | 09 vẫn ghi "spandex 20–25%". Tài liệu cũ ghi 12–25% hoặc 15–20%. 27 #1 chưa có quyết định. CF-13. |
| T-12 | UNI DRY | **Công nghệ xử lý thoát ẩm**, không phải tên vải. Nguyên lý: dẫn ẩm một chiều từ da ra lớp ngoài, hạn chế thấm ngược. Trang: `/cong-nghe-uni-dry` | FACT | 05 §4 | CONSISTENT (định nghĩa) | 21/11/2026 (nội bộ) | — | Mọi con số hiệu suất và chữ "độc quyền" đều PENDING. 121/123 sản phẩm từng có fallback `material: "UNI DRY"` trong schema (đã sửa trong code, chưa deploy). |
| T-13 | UNI BLENDED, UNI DRY PRO | Có trong tài liệu cũ, không thuộc hệ 5 dòng | FACT (tồn tại trong tài liệu) | 05 §2; 27 #2 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* founder / R&D | Trang Gym đã bỏ UNI BLENDED theo quyết định M0 ngày 05/11 (phạm vi một trang). CF-15. |
| T-14 | UNI POWERZIP, UniPick, UniFlow | Có trong tài liệu (18 §4 mô tả POWERZIP), chưa có trên menu website | FACT (tồn tại trong tài liệu) | 18 §4; 27 #20; báo cáo 20/11 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* founder / kinh doanh | Trang Gym đã bỏ POWERZIP theo quyết định M0 ngày 05/11. CF-15. |
| T-15 | Vải doanh nghiệp ngoài hệ 5 dòng | Cotton 100% · Polyester (PET) · Piquecool · "Lacoste USA" · "Lascote thể thao" (2 sản phẩm Pickleball) | FACT (tên đang dùng) | 01 (cam kết #2); 17 §2; 14 (APL06, APL08) | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* R&D | Chưa có thành phần hay thông số. "Lacoste" là tên thương hiệu của bên thứ ba. CF-15. |
| T-16 | An toàn chất liệu | Kiểm định theo **QCVN 01:2017/BCT** (formaldehyde, amin thơm từ thuốc nhuộm azo) | FACT (lời khẳng định) | 02 §4; 05 §5; 36 | PENDING (bằng chứng) | 21/11/2026 (nội bộ) | *(đề xuất)* R&D / QC | Repo không có phiếu kết quả nào (phòng thử nghiệm, ngày, mã vải). 36 §9.2 ghi "kiểm chứng được bằng giấy tờ" nhưng không đính kèm. Cách viết được phép theo 05 §5. |
| T-17 | Claim hiệu suất vải | Khô 10–15 phút · 200–300 lần giặt · UPF 30+/40+/50++ · kháng khuẩn · giãn dưới 3% · co giãn gấp 3–5 lần · áo nặng 90–100g | HYPOTHESIS | 05 §7; 27 #9; tài liệu sản phẩm cũ | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* R&D | Đã gỡ khỏi 68 sản phẩm trong DB ngày 15/11. Chưa gỡ: "giữ form 2–3 năm", "140–160g". |
| T-18 | Đường may | Máy 4 kim 6 chỉ; "một số dòng áo" có đường trần cong hai bên thân | FACT (máy) / PENDING (danh sách mẫu) | 03 §4; 27 #17 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* trưởng sản xuất | Con số "chỉ tơ co giãn 100–200%" chỉ có trong bài feedback viết lại (04). |
| T-19 | Bảng màu | Trang `/bang-mau`; hero ghi "100+ màu vải" | FACT (trang) / PENDING (con số) | `BangMauHero.jsx`; 06 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* kinh doanh | Có mã màu trùng (27 #23). |
| T-20 | Trường `material` trong DB | Trống ở 121/123 sản phẩm; 2 sản phẩm ghi "Lascote thể thao" | FACT (snapshot) | Báo cáo 20/11; ghi nhận 15/11 | PENDING | 15/11/2026 | *(đề xuất)* kinh doanh | Không tự suy chất liệu từ mô tả (18 §3). |
| T-21 | Giá | Công khai: "Liên hệ". Giá trong DB là [NỘI BỘ]. "Chỉ từ 99.000đ" có trong bản `/gioi-thieu` cũ. | DECISION (không đưa giá vào bài) | 18 §2; 01 (cam kết #4) | APPROVED (quy tắc nội dung); việc công bố giá PENDING | 21/11/2026 (nội bộ) | Quy tắc 18 §2. Việc công bố giá: *(đề xuất)* BĐH | Báo cáo 20/11 (H8) nêu giả thuyết thiếu giá thì mất các truy vấn có chữ "giá". |
| T-22 | Bảng size | Chưa có bảng size theo dòng. Schema từng dùng fallback S–3XL cho cả 123 sản phẩm, kể cả cốc, gấu bông (đã sửa trong code, chưa deploy). | FACT | Audit Sprint 0.5 (08/11) | PENDING | 08/11/2026 | *(đề xuất)* kinh doanh | — |

**Hướng dẫn bảo quản** (19 §5), FACT, CONSISTENT, dùng được: lộn trái áo khi giặt; giặt nhẹ; không ngâm lâu; không giặt nước trên 40°C; phơi bóng mát; không sấy nóng; không ủi lên hình in.

---

## 5. COMMERCIAL POLICIES

> Toàn bộ con số thương mại hiện **chưa có quyết định trong 27**. Bảng dưới liệt kê giá trị từng nguồn đúng như đang có, **không chọn giá trị nào**.

| ID | Hạng mục | Value theo nguồn | Loại | Source | Status | Last verified | Decision owner | Notes |
|---|---|---|---|---|---|---|---|---|
| C-01 | MOQ, mẫu và vải có sẵn | **10 sản phẩm** | FACT (đang công bố) | B2BInfoStrip (`companyInfo.productionFacts`: "Từ 10 sản phẩm", hiện trên mọi danh mục); `lib/knowledgeBase.ts`; `pages/api/ai/generate.ts`; 19 §2; 12 ("chính sách đối tác B2B"); 37 (M4) | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* trưởng kinh doanh → BĐH | 19 đề xuất câu công khai "từ 10 sản phẩm với mẫu và vải có sẵn". Strip đang viết chung "Từ 10 sản phẩm", không kèm điều kiện. 27 #4. CF-04. |
| C-02 | MOQ, mẫu Gym riêng | **80 sản phẩm** | DECISION (theo báo cáo, chưa có văn bản) | 09 ("80 chiếc, mẫu riêng Gym"); 19 §2 (theo sales); báo cáo 20/11 ghi "80 (Gym, đã duyệt)" | CONFLICT | 21/11/2026 (nội bộ) | Chưa ghi được người duyệt và ngày duyệt trong tài liệu nào | Không trang nào đang hiển thị con số 80. Trang Gym ghi "tư vấn theo mẫu". CF-04. |
| C-03 | MOQ, các trường hợp khác | Đơn thiết kế riêng 50–100 · màu hoặc vải ngoài bảng 30 · may áo mẫu thật trước sản xuất 50 · đại lý 10 | FACT (theo kịch bản sales và trang đại lý) | 19 §2; `chinh-sach-dai-ly.jsx` | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* trưởng kinh doanh | Pilates, Yoga, Áo gió đang viết "tùy mẫu và dòng vải". CF-04. |
| C-04 | Thời gian sản xuất | Strip: **7–12 ngày** · `/huong-dan-dat-hang`: **3–7 ngày làm việc** · `/gioi-thieu`: mẫu có sẵn kèm in logo **trong 3 ngày** · 09: 2–3 ngày (mẫu sẵn), 10–12 ngày (mẫu mới), "cam kết 7 ngày" cho 100 áo gấp · sales: 10–15 (có thể 7–10), 15–20 (phải nhập vải), 12–15 (mùa cao điểm), 7–10 (màu khác, số lượng ít) · gia công mẫu: 2 ngày (website), 5–7 hoặc 2–3 ngày (sales) | FACT (nhiều giá trị) | `companyInfo.productionFacts`; `pages/huong-dan-dat-hang.jsx:262`; 19 §3; 09; 33 | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* trưởng sản xuất + kinh doanh → BĐH | 27 #5. Câu Q1 (3–7 ngày tính từ mốc nào) gửi BĐH ngày 08/11, chưa có trả lời. CF-05. |
| C-05 | Đặt cọc | 28: **50%** sau khi duyệt maket, kèm câu "không được tự ý thay đổi" · `/huong-dan-dat-hang` §2: **30%–50%** · cùng trang đó, bước 3: "đặt cọc theo thỏa thuận" | FACT (nhiều giá trị) | 28 §3.5, §7.4; `pages/huong-dan-dat-hang.jsx:125, 235` | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* kế toán / BĐH | Báo cáo 20/11 chưa nêu mâu thuẫn này. Phát hiện khi lập register. CF-06. |
| C-06 | Thanh toán phần còn lại | Sau khi nhận hàng, theo phương thức đã thống nhất. Theo 28 là 50% còn lại. | FACT | 28 §3.12; `huong-dan-dat-hang.jsx:155` | CONSISTENT (thời điểm); tỷ lệ phụ thuộc C-05 | 21/11/2026 (nội bộ) | — | — |
| C-07 | Hợp đồng | Ký hợp đồng hoặc xác nhận đơn đặt hàng; đơn có hiệu lực sản xuất khi duyệt xong maket | FACT | `huong-dan-dat-hang.jsx:125`; `dieu-khoan-su-dung.jsx:192` | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| C-08 | Bảo hành lỗi sản xuất | `/chinh-sach-bao-hanh` và `/chinh-sach-doi-tra`: **30 ngày**, bảo hành 100% chi phí lỗi do sản xuất · trang xưởng (DirectPost trong DB): **60 ngày** (theo review 08/11) | FACT (nhiều giá trị) | `chinh-sach-bao-hanh.jsx:121`; `chinh-sach-doi-tra.jsx:156`; review Sprint 6.2.2-A (08/11) | CONFLICT | 21/11/2026 (nội bộ, riêng DB post đối chiếu ngày 08/11) | *(đề xuất)* BĐH | CF-07. |
| C-09 | Bảo hành hình in (logo) | 30 ngày: 100% lỗi bong, nứt do sản xuất · tháng 2–6: hỗ trợ 50% chi phí in lại nếu xác nhận lỗi nhà sản xuất · sau 12 tháng: khách chịu nếu muốn in lại · độ bền logo 18–24 tháng | FACT (chỉ có trong tài liệu sales và founder) | 19 §4; 31 "Chính sách bảo hành logo" | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | 27 #16. Chưa đối chiếu với `/chinh-sach-bao-hanh`. Khoảng tháng 7–12 không được nói tới. CF-07. |
| C-10 | "Không tính phí nếu sản phẩm không đạt chuẩn" | Có trong cam kết trên website `/gioi-thieu` (bản 24/9) | FACT (lời cam kết) | 01; 19 §4 | PENDING (điều kiện) | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | 27 #16. Không rõ "đạt chuẩn" theo tiêu chí nào. CF-07. |
| C-11 | Chính sách mẫu | Thiết kế, tư vấn concept, mockup: **miễn phí** (FACT theo website) · mockup "trong 1 giờ" (36, 09) · khách duyệt áo mẫu trước khi sản xuất toàn bộ đơn (19 §1) · mẫu vải miễn phí (sales; `/bang-mau` có nút nhận mẫu vải) | FACT + HYPOTHESIS | 19 §1; 20; 36 §1.4; 09; 06 | CONFLICT (một phần) | 21/11/2026 (nội bộ) | *(đề xuất)* trưởng kinh doanh | Thiết kế miễn phí thì CONSISTENT. "Trong 1 giờ" và "mẫu vải miễn phí" thì PENDING. Chưa rõ áo mẫu có tính phí hay không, và có cần MOQ 50 như sales ghi không. CF-34. |
| C-12 | Giao hàng | Giao toàn quốc: FACT. Miễn phí giao hàng toàn quốc: chưa xác minh. | FACT / PENDING | 19 §4; 18 §4 và mẫu nội dung sản phẩm ("Miễn phí giao hàng toàn quốc", "freeship") | CONFLICT (miễn phí) | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | 27 #16. CF-35. |
| C-13 | Lưu rập và màu để đặt lại đồng bộ | Univi lưu thông số rập và màu để tái đặt khi phòng tập mở thêm cơ sở | FACT (điểm khác biệt được phép nói) | 02 §4; 10 §3 | CONSISTENT | 21/11/2026 (nội bộ) | — | Chưa có trang quy trình riêng và chưa có case minh chứng (báo cáo 20/11, E4). |
| C-14 | Chiết khấu khách cũ, chính sách đại lý | Khách cũ hỏi chiết khấu có trong danh sách câu hỏi sales (19 §7), không có chính sách. Trang `/chinh-sach-dai-ly` tồn tại; không rõ còn hiệu lực. | FACT (câu hỏi, trang) | 19 §7; 08 §3; báo cáo 20/11 §D | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* trưởng kinh doanh | — |

---

## 6. CUSTOMER & CASE STUDIES

| ID | Hạng mục | Value | Loại | Source | Status | Last verified | Decision owner | Notes |
|---|---|---|---|---|---|---|---|---|
| K-01 | Khách hàng lý tưởng (ICP) | Chủ chuỗi phòng tập (Gym, Fitness, Yoga, Pilates, Wellness) hoặc doanh nghiệp quy mô vừa trở lên; coi trọng uy tín và chi phí sử dụng dài hạn hơn giá rẻ nhất | DECISION | 08 §1 (Phase 2); 37 | APPROVED (Phase 2) | 21/11/2026 (nội bộ) | Phase 2 | — |
| K-02 | Thứ tự ưu tiên thị trường | 1. Fitness B2B · 2. Doanh nghiệp · 3. B2C nhóm nhỏ · 4. Xuất khẩu (dài hạn, không nhắc trong bài) | DECISION | 08 §2 | CONSISTENT | 21/11/2026 (nội bộ) | Phase 2 | — |
| K-03 | Nhóm phụ | Đại lý, shop, đơn vị cần phôi áo; ban tổ chức giải chạy, giải Pickleball, sự kiện thể thao doanh nghiệp | FACT | 08 §3 | CONSISTENT | 21/11/2026 (nội bộ) | — | — |
| K-04 | Khách Univi không nhắm tới | Khách mang vải ngoài vào gia công; khách chỉ quan tâm giá rẻ nhất | DECISION | 08 §4 | CONSISTENT | 21/11/2026 (nội bộ) | — | Website chưa nói rõ điều này (báo cáo 20/11). |
| K-05 | Khách doanh nghiệp đã nêu tên | Sun Group (SunWorld Hạ Long, Cát Bà, Sầm Sơn, Hà Nam, Sun Bavaria) · Vingroup · Hyundai Thành Công / PSC Cars (Thành Công Group) · Tập đoàn Than – Khoáng sản Việt Nam · Herbalife · Yến Sào Hoàng Việt · GHT Group | FACT (theo PDF và website) | 04 §2; 17 §3 | CONSISTENT (đã công bố). **Quyền dùng logo và tên: PENDING** | 21/11/2026 (nội bộ) | *(đề xuất)* kinh doanh (xin phép khách) | PDF viết sai "Huyndai TC". |
| K-06 | Tên chỉ có trong tên mẫu sản phẩm | Gtel · HVNest · NetViet TV · Xanh SM | FACT (tên mẫu trên website) | 04 §2; 17 §3 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* kinh doanh | Tên mẫu sản phẩm chưa đủ chứng minh đây là khách hàng đã phục vụ. CF-33. |
| K-07 | Tên chỉ có trong brief ngoài | Vietnam Post · VMMAF/LION · Thành Công asset co. · Jumping Festival 2026 | HYPOTHESIS | Brief hồ sơ năng lực 09/11, không có trong PDF | PENDING | 09/11/2026 | *(đề xuất)* kinh doanh | Bản HTML hồ sơ năng lực đã cố ý không đưa các tên này. CF-33. |
| K-08 | Khách phòng tập, CLB | KickFit Sport · The One Kickfit · Welly Fitness · GoFit · ZENFIT · FitCaree · Home Pilates · The Fit Space · Mysterise Fitness · New Body Fit · ByFit · AhaGym · FunFit · LadysFit · Instructor Jumping Fitness · LIF UP · Goldmark Fitness · Bloom Fitness & Yoga | FACT | 04 §3 | CONSISTENT. Quyền dùng logo: PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* kinh doanh | — |
| K-09 | Trang feedback | 20 URL `/feedback/...` | FACT | 04 §4 | CONSISTENT | 21/11/2026 (nội bộ) | — | Có slug sai chính tả (sunword, laday-sfit); đổi URL phải có 301. Bản `.md` trong knowledge là bản viết lại, **không phải trích dẫn nguyên văn**. |
| K-10 | Số khách hàng | 500+ · "hàng nghìn" · "hàng ngàn" · "hàng trăm nghìn" · "80% phòng tập VN" (đã loại) | FACT (nhiều giá trị) | 01; 03; 36; PDF; `lib/knowledgeBase.ts:435`; bản `/gioi-thieu` cũ | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | 27 #8. Mẫu bài của AI writer (`knowledgeBase.ts`) đang chèn "hàng ngàn chuỗi phòng tập". CF-10. |
| K-11 | Sản lượng đã bàn giao | "Hơn 100.000 sản phẩm trong hơn một năm" cho mảng thể thao · "hơn 5 vạn chiếc áo" (bài feedback) · AG18 "đã bán 1.500+" (trang sản phẩm) | FACT (nhiều giá trị) | 03 §1; 36; 04 (feedback); 04 §5 | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* kinh doanh | Mốc thời gian của "hơn một năm" chưa rõ. CF-11. |
| K-12 | Case study | **Chưa có case study nào có số liệu và sự đồng ý của khách.** 04 §6 có khung case study. "Case Study: Phòng Gym 30 Nhân Sự" (31) và ví dụ 30 nhân sự (07, 32) chỉ là **ví dụ minh họa**. | FACT (tình trạng) | 04 §6; 31; báo cáo 20/11 (E5) | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* kinh doanh + marketing | Không trình bày ví dụ minh họa như case study thật. |
| K-13 | Đánh giá sản phẩm (review) | DB có 4 review từ cùng một tên, nội dung rỗng. Review schema: NO-GO. | FACT | Audit Sprint 0.5 (08/11) | PENDING (tính xác thực) | 08/11/2026 | *(đề xuất)* BĐH | Sau khi deploy, review cần cờ `approved` mới hiển thị. Không bịa rating hay số review. |
| K-14 | Hoạt động cộng đồng | Quỹ UNIVI vì cộng đồng, thành lập 9/12/2023; trao học bổng hằng tháng tại huyện Mường Khương (Lào Cai) | FACT | 01 §8 (có ảnh) | APPROVED cho dùng trong bài thương hiệu, không dùng làm luận điểm bán hàng | 21/11/2026 (nội bộ) | Theo 01 §8 | "Huyện" là tên hành chính cũ. |

**Bằng chứng được phép công bố hiện nay:** tên khách ở K-05 và K-08 (đã công khai, quyền dùng logo chưa xác nhận); 20 trang feedback ở K-09; tóm tắt định tính ở 04 §5 (không đặt trong ngoặc kép); quỹ cộng đồng ở K-14. **Không được công bố:** số liệu kết quả gán cho khách, review trong DB, ví dụ minh họa trình bày như case study, tên ở K-06 và K-07.

---

## 7. BRAND CLAIMS

| ID | Claim | Value / cách viết | Loại | Source | Status | Last verified | Decision owner | Notes |
|---|---|---|---|---|---|---|---|---|
| CL-01 | Slogan | YOUR UNIFORM, YOUR BRAND! | FACT | B-10 | CONSISTENT | 21/11/2026 (nội bộ) | Anh (marketing) | CF-26 (dấu "!"). |
| CL-02 | Định vị TIÊN PHONG | Dùng câu ở B-11, tối đa 1–2 lần mỗi bài. Không thay bằng "hàng đầu", "số 1". | DECISION | 02 §1 | APPROVED (câu chữ); **căn cứ pháp lý PENDING** | 08/11/2026 | Anh (câu chữ). Căn cứ pháp lý: *(đề xuất)* pháp chế | 27 #11. Luật Quảng cáo hạn chế từ ngữ mang tính "nhất" nếu không có tài liệu chứng minh (02 §1). CF-17. |
| CL-03 | "Số 1", "dẫn đầu", "hàng đầu", "biểu tượng sáng tạo hàng đầu" | Không dùng | DECISION (M1) | 02 §3, §5 | DEPRECATED | 21/11/2026 (nội bộ) | Phase 2 | Vẫn còn trong PDF và phần "Tư liệu gốc" của 01. Ngày 08/11 từng ghi nhận "hàng đầu" ở 4 vị trí trên site. CF-18. |
| CL-04 | "Độc quyền" (vải, công nghệ, nhà máy) | Không dùng; thay bằng "do Univi phát triển" | DECISION | 02 §5; 05 §4 | DEPRECATED | 21/11/2026 (nội bộ) | 02 | 36 và 37 vẫn dùng (36 viết "sở hữu độc quyền công nghệ"). Đã gỡ khỏi DB sản phẩm ngày 15/11. 27 #10 vẫn mở. CF-16. |
| CL-05 | "Tiết kiệm 40–50%", "giá tận gốc, tận xưởng", "giá thành cạnh tranh nhất" | Không dùng | DECISION (M3) | 02 §5 | DEPRECATED | 21/11/2026 (nội bộ) | Phase 2 | 36 (§1.4, VRIO C3), bài feedback và PDF vẫn có. CF-19. |
| CL-06 | "Chất lượng gấp đôi, giá bằng một nửa" | Không dùng | DECISION (M3) | 02 §3 | DEPRECATED | 21/11/2026 (nội bộ) | Phase 2 | — |
| CL-07 | "Hơn 80% phòng tập VN dùng Univi", "99% khách hàng…" | Không dùng | DECISION | 02 §5; 27 #8 | DEPRECATED | 21/11/2026 (nội bộ) | 02 | — |
| CL-08 | Univi là "xưởng may" | "Xưởng may" chỉ dùng làm từ khóa. Câu đúng: "Univi sản xuất trực tiếp tại xưởng, không qua trung gian." | DECISION (M2) | 02 §3 | APPROVED (quy tắc); website CONFLICT | 21/11/2026 (nội bộ) | Phase 2 | Title trang chủ "Xưởng May Đồng Phục Thể Thao Tại Hà Nội" (`pages/index.js:43`) và schema description "Xưởng thiết kế và sản xuất…" (`_app.js:88`) đang trái M2. Báo cáo 20/11 (H2) đề nghị chờ dữ liệu GSC trước khi đổi. CF-29. |
| CL-09 | An toàn QCVN 01:2017/BCT | Viết: "đáp ứng quy chuẩn an toàn QCVN 01:2017/BCT". Không viết: "rất ít đơn vị đạt chuẩn", "ngừa ung thư". | DECISION (cách viết) + FACT (lời khẳng định) | 02 §5; 05 §5 | APPROVED (cách viết); bằng chứng PENDING | 21/11/2026 (nội bộ) | 02 / 05 | Xem T-16. |
| CL-10 | Claim sức khỏe, y tế | Không dùng: hỗ trợ tuần hoàn máu, giảm chấn thương, giảm chuột rút, ngừa ung thư | DECISION | 02 §5 | DEPRECATED | 21/11/2026 (nội bộ) | 02 | Đã gỡ khỏi 1 bài trong DB ngày 15/11. |
| CL-11 | Kháng khuẩn, khử mùi, "không bao giờ có mùi" | Chưa dùng | HYPOTHESIS | 02 §5; 05 §7 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* R&D | Bài feedback có lời kể "không có mùi". Đó là trải nghiệm cá nhân, không phải kết quả thử nghiệm. |
| CL-12 | Điểm khác biệt được phép nói | Nghiên cứu chất liệu theo bộ môn và vị trí; 5 dòng vải có thông số; UNI DRY; QCVN 01:2017/BCT; sản xuất khép kín tại xưởng; 2S Uniform; lưu rập và màu để đặt lại | DECISION | 02 §4 | APPROVED | 21/11/2026 (nội bộ) | 02 | QCVN và "khép kín" vẫn cần evidence pack (báo cáo 20/11, P1). |
| CL-13 | "Chất liệu nhập khẩu" | Chưa dùng | HYPOTHESIS | 02 ("Tư liệu gốc", USP 07); 09 | PENDING | 15/11/2026 | *(đề xuất)* R&D | Đã gỡ khỏi DB sản phẩm ngày 15/11. |
| CL-14 | "Thiết kế riêng cho thể trạng người Việt" | Chưa dùng | HYPOTHESIS | 02 ("Tư liệu gốc", USP 08) | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* R&D | Chưa có dữ liệu bảng size hay số đo. |
| CL-15 | Độ bền sử dụng | "Đồng hành 2–3 năm thay vì thay mới 2–3 lần/năm" (36) · "giữ form 2–3 năm" (sản phẩm) · "logo bền 18–24 tháng" (31) · "dùng 12–18 tháng" (ví dụ ở 31) | HYPOTHESIS | 36 §5; DB sản phẩm; 31 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* R&D | Chưa có số liệu đo. |
| CL-16 | "Thương hiệu quốc tế giá cao gấp bốn lần" | — | HYPOTHESIS | 36 §1.3 | PENDING | 21/11/2026 (nội bộ) | — | Không có nguồn. Không dùng ra ngoài. |
| CL-17 | "Cam kết 7 ngày cho 100 áo gấp", "thiết kế miễn phí trong 1 giờ" | — | HYPOTHESIS | 09; 36 | PENDING | 21/11/2026 (nội bộ) | *(đề xuất)* kinh doanh | 09 tự gắn [CẦN XÁC MINH]. |
| CL-18 | "Đã chứng minh" trong doc 36 §9.2 | Gồm: Đan Phượng, Hải Dương, MOQ 10, QCVN "kiểm chứng được bằng giấy tờ", hơn 100.000 sản phẩm, case study đã hoàn thành | HYPOTHESIS (về mặt dữ liệu) | 36 §9.2 | CONFLICT | 21/11/2026 (nội bộ) | *(đề xuất)* BĐH | Mục "Proven" của 36 mâu thuẫn với P-01, C-01, T-16 và K-12. Không dùng 36 làm nguồn FACT. CF-20. |
| CL-19 | Tầm nhìn "trở thành công ty niêm yết", "hệ sinh thái đa thương hiệu" | — | HYPOTHESIS ([NỘI BỘ]) | 01; 36 | PENDING | 21/11/2026 (nội bộ) | — | Không dùng làm luận điểm bán hàng. |
| CL-20 | Câu "vì sao chọn Univi" chuẩn | 02 §7 | DECISION | 02 §7 | CONSISTENT | 21/11/2026 (nội bộ) | 02 | — |
| CL-21 | "Đơn vị sản xuất trong lĩnh vực…", "nhà sản xuất" | 36 mô tả Univi là "đơn vị sản xuất" / "nhà sản xuất và cung cấp giải pháp" | FACT (mô tả) | 36 §1.1, §1.4 | CONSISTENT với M2 nếu không gọi là "xưởng may" | 21/11/2026 (nội bộ) | — | Ghi lại để tránh nhầm với CL-08. |
| CL-22 | "Không qua trung gian", "khép kín từ A đến Z" | Được dùng theo câu M2 | DECISION | 02 §3, §4 | CONSISTENT | 21/11/2026 (nội bộ) | 02 | Câu "loại bỏ hoàn toàn trung gian thương mại" ở 36 mạnh hơn mức 02 cho phép. |

---

## 8. SEO BUSINESS HYPOTHESES (giữ nguyên từ báo cáo 20/11)

Tất cả là **HYPOTHESIS**, status **PENDING**, chưa có dữ liệu GSC hay keyword.

| ID | Giả thuyết | Cách kiểm chứng |
|---|---|---|
| H1 | Có 5 tên thương hiệu cùng lưu hành nên Google và AI khó gộp về một entity | Knowledge Panel; truy vấn thương hiệu trong GSC; bộ 43 prompt AI |
| H2 | Title và schema có chữ "xưởng" kéo định vị về gia công (trái M2) | Dữ liệu query trong GSC trước khi đổi |
| H3 | Mảng doanh nghiệp có nền SEO yếu vì 55 sản phẩm trống nội dung và noindex | Impressions trong GSC theo nhóm URL |
| H4 | Thiếu bằng chứng công khai làm giới hạn E-E-A-T cho truy vấn thương mại B2B | So sánh SERP với đối thủ |
| H5 | MOQ và tiến độ mâu thuẫn làm giảm niềm tin và khiến AI trả lời không nhất quán | Bộ 43 prompt AI visibility |
| H6 | 2S Uniform chưa được khai thác như một entity | Traffic và internal link tới `/giai-phap-2s` |
| H7 | Gym và Pilates có nhu cầu B2B cao nhất trong các ngách | GSC hoặc keyword tool |
| H8 | Không hiển thị giá nên không bắt được truy vấn có chữ "giá" | Kiểm tra SERP |

---

## 9. Quyết định đã có nhưng chưa ghi vào `27-can-xac-minh.md`

Các mục dưới đây đã có người quyết, nhưng file có thẩm quyền cao nhất chưa ghi nhận. **Register này không tự ghi vào 27.** Danh sách chỉ để người có thẩm quyền chép sang nếu đồng ý.

| Quyết định | Ngày | Người quyết (theo ghi nhận) | Dòng tương ứng trong 27 |
|---|---|---|---|
| TikTok chính thức: @dongphucunivi | 14/11/2026 | Anh (marketing) | #14 |
| Giờ làm việc: T2–T7, 08:00–18:00, Chủ nhật nghỉ | 09/11/2026 | Anh (marketing) | (chưa có dòng) |
| Xưởng: "khoảng 2.000 m² tại Chương Mỹ, Hà Nội" | 08/11/2026 | BĐH | #6 (một phần) |
| Công suất: "khoảng 100.000 sản phẩm/tháng" | 08/11/2026 | BĐH | (chưa có dòng) |
| Mã UNI COOL PIQUÉ: UNIA114; tên vải viết liền UNI SUPERCOOL, UNI QUICKDRY | 14/11/2026 | Anh (marketing) | #3 |
| Chức danh founder: "Co-Founder Univi Sport" | 15/11/2026 | Anh (marketing) | (chưa có dòng) |
| Giữ nguyên văn câu định vị | 08/11/2026 | Anh (marketing) | #11 (chỉ phần câu chữ, không phải căn cứ pháp lý) |
| Trang Gym: bỏ UNI BLENDED, POWERZIP; bỏ địa chỉ, email, MOQ chưa xác minh | 05/11/2026 | Anh (marketing) | #2, #20 (phạm vi một trang) |
| MOQ Gym 80 | **Không ghi được ngày và người duyệt** | Báo cáo 20/11 ghi "đã duyệt" | #4 |

---

## 10. Giới hạn của register này

- Không crawl site live. Code local có nhiều thay đổi chưa deploy, nên trang live có thể khác.
- Không tra cứu nguồn độc lập (ĐKKD, chứng thư, Google Business Profile).
- Không mở lại PDF hồ sơ năng lực; nội dung PDF lấy qua 03 và ghi nhận ngày 09/11.
- Các báo cáo sprint trước (Sprint 6.2.2-A, 6.2.3, 0.5) không còn trong repo. Những quyết định trích từ đó dựa trên nhật ký phiên làm việc, ghi kèm ngày.
- Không sửa file nguồn, không sửa code, không deploy.
