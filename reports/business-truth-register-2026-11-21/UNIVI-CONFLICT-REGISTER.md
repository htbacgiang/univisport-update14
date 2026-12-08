# UNIVI CONFLICT REGISTER

**Phiên bản:** v0.1 (bản nháp)
**Ngày lập:** 21/11/2026
**Đi kèm:** `UNIVI-BUSINESS-TRUTH-REGISTER.md`. Mã B-, L-, P-, T-, C-, K-, CL- trỏ sang file đó.
**Nguyên tắc:** file này liệt kê giá trị của từng nguồn đúng như đang có. **Không chọn giá trị, không đề xuất giá trị "đúng", không sửa tài liệu nguồn.** Mỗi mục kết thúc bằng câu hỏi cần người có thẩm quyền trả lời.

---

## 0. Thang rủi ro

| Mức | Tiêu chí |
|---|---|
| **Cao** | Đang hiển thị công khai (website, schema, PDF tải về) **và** thuộc một trong ba nhóm: (a) có thể tạo nghĩa vụ hợp đồng hoặc tranh chấp với khách (MOQ, tiến độ, cọc, bảo hành); (b) có rủi ro pháp lý quảng cáo (TIÊN PHONG, độc quyền); (c) làm sai danh tính entity (tên, pháp nhân, địa chỉ). |
| **Trung bình** | Đang công khai nhưng ít hệ quả pháp lý, **hoặc** chưa công khai nhưng nằm trong nguồn mà AI writer hoặc người viết đọc trực tiếp, nên dễ lan ra ngoài. |
| **Thấp** | Đã có quyết định nhưng tài liệu cũ chưa đồng bộ, hoặc khác biệt nhỏ về cách viết. |

Cột "Công khai?" dựa trên code local và ghi nhận trước đó, **chưa kiểm tra site live hôm nay**.

---

## 1. Bảng tổng hợp

Có 34 mâu thuẫn. Mã CF-31 và CF-32 bỏ trống: trong lúc lập register, hai mục này được gộp vào CF-02 (năm thành lập so với pháp nhân) và CF-28 (ảnh Wego).

| ID | Chủ đề | Rủi ro | Công khai? | Có trong 27? | Có quyết định ngoài 27? |
|---|---|---|---|---|---|
| CF-01 | Tên thương hiệu và kiến trúc thương hiệu | Cao | Có (schema, LinkedIn, /gioi-thieu) | Không | Không |
| CF-02 | Quan hệ Univi ↔ Unicore Holdings trong schema | Cao | Có (schema) | Không | Một phần (footer 14/11) |
| CF-03 | Địa điểm xưởng | Cao | Có (PDF, tài liệu) | #6 | Có (BĐH 08/11, Chương Mỹ) |
| CF-04 | MOQ | Cao | Có (strip mọi danh mục) | #4 | Một phần (Gym 80, không có văn bản) |
| CF-05 | Thời gian sản xuất | Cao | Có (strip, /huong-dan-dat-hang) | #5 | Không |
| CF-06 | Tỷ lệ đặt cọc | Cao | Có (/huong-dan-dat-hang) | Không | Không |
| CF-07 | Bảo hành | Cao | Có (2 trang chính sách, trang xưởng) | #16 | Không |
| CF-28 | Hồ sơ năng lực PDF lỗi thời | Cao | Có (PDF tải về) | #22, #25 | Không |
| CF-16 | Chữ "độc quyền" | Cao | Có (PDF, có thể còn trong bài) | #10 | Có (02 cấm) |
| CF-17 | Căn cứ pháp lý chữ TIÊN PHONG | Cao | Có (mọi pillar) | #11 | Một phần (câu chữ 08/11) |
| CF-09 | Số nhân sự | Trung bình | Có (/giai-phap-2s "100+") | #7 | Không |
| CF-10 | Số khách hàng | Trung bình | Có (AI writer chèn "hàng ngàn") | #8 | Không |
| CF-11 | Sản lượng đã bàn giao | Trung bình | Chưa rõ | Không | Không |
| CF-12 | Cách viết diện tích và công suất | Trung bình | Có (pillar thiếu "khoảng") | Không | Có (BĐH 08/11) |
| CF-13 | Tỷ lệ elastane | Trung bình | Đã gỡ khỏi DB; 09 còn | #1 | Một phần (DB 15/11) |
| CF-15 | Tên vải và dòng ngoài hệ 5 dòng | Trung bình | Có (Lascote, Lacoste USA) | #2, #20 | Một phần (trang Gym 05/11) |
| CF-18 | "Số 1 / hàng đầu" | Trung bình | Có (PDF) | Không | Có (M1) |
| CF-19 | "Tiết kiệm 40–50%", "giá tận xưởng" | Trung bình | Có thể (bài feedback, PDF) | Không | Có (M3) |
| CF-20 | Mục "Đã được chứng minh" của doc 36 | Trung bình | Không (nội bộ), nhưng là đầu vào chiến lược | Không | Không |
| CF-27 | Vai trò domain .vn | Trung bình | Có | #13 | Không |
| CF-29 | "Xưởng may" trong title và schema (M2) | Trung bình | Có | Không | Quy tắc M2 có; việc áp dụng chưa |
| CF-33 | Tên khách hàng chưa đủ căn cứ | Trung bình | Có (tên mẫu sản phẩm) | Không | Không |
| CF-35 | Miễn phí giao hàng | Trung bình | Có thể (mẫu nội dung sản phẩm) | #16 | Không |
| CF-08 | Giờ làm việc | Thấp | Code đúng; doc 01 sai | Không | Có (09/11) |
| CF-14 | Mã COOL PIQUÉ, mất lưu vết | Thấp | Không | #3 | Có (14/11) |
| CF-21 | Chức danh founder | Thấp | Đã thống nhất trong code và DB | Không | Có (15/11) |
| CF-22 | Email công khai | Thấp | Một phần (footer có, schema không) | #15 | Không |
| CF-23 | TikTok | Thấp | Code đúng; doc 01 cũ | #14 | Có (14/11) |
| CF-24 | Số năm kinh nghiệm | Thấp | Có | Không | Không |
| CF-25 | Hai bộ giá trị cốt lõi | Thấp | Chưa rõ | Không | Không |
| CF-26 | Dấu "!" trong slogan | Thấp | Có | Không | Không |
| CF-30 | Thời gian R&D | Thấp | Chưa rõ | Không | Một phần (03) |
| CF-34 | Chính sách mẫu và mockup | Trung bình | Có (thiết kế miễn phí) | #16 | Không |
| CF-36 | Bảng 27 trống | Cao (về quy trình) | — | — | — |

---

## 2. Chi tiết

### CF-01 · Tên thương hiệu và kiến trúc thương hiệu — **Cao**

| Nguồn | Giá trị |
|---|---|
| `companyInfo.name`, schema `name`, 01 §1 | Đồng Phục Univi |
| `companyInfo.brandName` | Univi Uniform |
| schema `alternateName` (`_app.js:87`) | Univi · Univi Sport · Univi Uniform |
| `/gioi-thieu` | "Đồng Phục Univi (Univi Sport)" |
| 01 §1, tư liệu gốc 01 và 02, khối liên hệ trong DirectPost | UNIVI SPORTS UNIFORM |
| 01 §3 (hệ sinh thái) | Univi Uniform = dòng đồng phục **doanh nghiệp**; Univi Sport = dòng **thể thao** |
| LinkedIn | /company/univi-uniform |

**Vì sao rủi ro cao:** hiện có 5 tên đang lưu hành. Riêng "Univi Uniform" vừa là brandName của toàn site, vừa là tên một dòng con. Báo cáo 20/11 xếp đây là H1 (thực thể bị phân mảnh).
**Người quyết *(đề xuất)*:** BĐH.
**Câu hỏi:**
1. Entity chính trên website, schema và Google Business Profile là "Đồng Phục Univi", "Univi" hay "Univi Sport"?
2. "Univi Sport" và "Univi Uniform" là dòng con (sub-brand) hay tên khác của cùng một thương hiệu?
3. "UNIVI SPORTS UNIFORM" còn được dùng không? Nếu có, dùng ở đâu?
4. Trang LinkedIn "univi-uniform" đại diện cho thương hiệu nào?

---

### CF-02 · Quan hệ Univi ↔ Unicore Holdings — **Cao**

| Nguồn | Cách thể hiện |
|---|---|
| Schema Organization (`_app.js:85–102`) | `name` "Đồng Phục Univi" + `legalName` "Công ty Cổ phần Tập đoàn Unicore Holdings" + `foundingDate` 2017, trên **cùng một entity**, không có `parentOrganization` |
| Footer (sửa 14/11) | Thương hiệu **thuộc** Công ty CP Tập đoàn Unicore Holdings |
| 01 §2 | Unicore là "doanh nghiệp **sở hữu** hiện tại" |
| 01 §3 | Unicore sở hữu 6 thương hiệu |
| 01 §2; 36 | Tiền thân Bảo Phong Evenes (7/2017), chuyển đổi 3/2026 |

**Vì sao rủi ro cao:** schema nói Univi **là** Unicore; footer và tài liệu nói Univi **thuộc** Unicore. `foundingDate` 2017 lại gắn với một pháp nhân hình thành năm 2026.
**Người quyết *(đề xuất)*:** BĐH + người phụ trách pháp lý.
**Câu hỏi:**
1. Unicore Holdings là công ty mẹ của thương hiệu Univi, hay Univi chỉ là tên thương mại của chính Unicore?
2. MST 0111401705 thuộc pháp nhân mới đăng ký năm 2026, hay là MST của Bảo Phong Evenes được giữ lại sau chuyển đổi?
3. "Chuyển đổi" ngày 3/2026 là chuyển đổi loại hình doanh nghiệp (cùng pháp nhân, cùng MST) hay thành lập pháp nhân mới?
4. Có thể cung cấp bản đăng ký kinh doanh (ngày cấp, nơi cấp) để đối chiếu không?

---

### CF-03 · Địa điểm xưởng — **Cao**

| Nguồn | Giá trị |
|---|---|
| `companyInfo.factory`, `/gioi-thieu`, schema, bài founder (DB), `lib/knowledgeBase.ts:178` | Chương Mỹ, Hà Nội ("Phường Chương Mỹ"), không có số nhà |
| Ghi nhận ngày 08/11 | BĐH duyệt công bố "khoảng 2.000 m² tại Chương Mỹ, Hà Nội" |
| 01 §7 (bảng liên hệ) | Đan Phượng, Hà Nội; phân xưởng số 03 tại Hải Dương |
| 02, tư liệu gốc (USP 02) | "Xưởng sản xuất 2.000m² tại Đan Phượng" |
| 09 | "2.000m² tại Đan Phượng (KHÔNG dùng 1.000m²)" |
| 36 §1.2, §6, §9.2 | Đan Phượng + phân xưởng Hải Dương, xếp vào mục "Đã được chứng minh" |
| PDF hồ sơ năng lực, video YouTube (báo cáo 20/11) | Đan Phượng |
| 01 §4 | Xưởng đầu tiên ở Sóc Sơn (2017) |
| 03 §1 | Phân xưởng số 03 Hải Dương [FACT]; tổng số xưởng [CẦN XÁC MINH] |

**Vì sao rủi ro cao:** PDF tải về và video vẫn ghi Đan Phượng, trong khi website ghi Chương Mỹ. Tài liệu chiến lược còn coi Đan Phượng là "đã chứng minh", nên AI hoặc người viết đọc 36 sẽ đưa lỗi cũ quay lại.
**Người quyết:** BĐH (đã quyết phần Chương Mỹ ngày 08/11; phần còn lại chưa).
**Câu hỏi:**
1. Xác nhận lại để ghi vào 27: xưởng chính hiện tại ở Chương Mỹ. Đan Phượng là xưởng cũ đã chuyển đi, hay vẫn còn hoạt động?
2. Địa chỉ chi tiết của xưởng Chương Mỹ (số nhà, đường, tên đơn vị hành chính hiện hành) có được công bố không? Chữ "phường" có đúng không (câu Q3)?
3. Phân xưởng Hải Dương còn hoạt động không? Nếu còn, tên địa chỉ mới sau sáp nhập là gì? "Số 03" có nghĩa là có ít nhất 3 xưởng không?
4. Sóc Sơn chỉ là mốc lịch sử năm 2017, hay vẫn là một địa điểm sản xuất (câu Q2)?

---

### CF-04 · MOQ — **Cao**

| Nguồn | Giá trị |
|---|---|
| B2BInfoStrip (`companyInfo.productionFacts`), hiện trên trang chủ và mọi danh mục | "Từ 10 sản phẩm", **không kèm điều kiện** |
| `lib/knowledgeBase.ts`, `pages/api/ai/generate.ts` (AI writer) | 10 sản phẩm "với mẫu và vải có sẵn" |
| 12 (Yoga) | 10 chiếc, "chính sách đối tác B2B" |
| 37 (M4), 35 | MOQ 10; 35 tự cảnh báo "không nên biến 10 chiếc thành lời hứa chung" |
| 36 §1.2, §9.2 | MOQ 10, xếp vào "Đã được chứng minh" |
| 09 | 10 (chính sách đối tác) / **80 (mẫu riêng Gym)** |
| Báo cáo 20/11 | "80 (Gym, đã duyệt)". **Không tìm thấy văn bản ghi ngày duyệt hay người duyệt.** |
| 19 §2 (theo kịch bản sales) | Mẫu và vải có sẵn: 10 · áo mẫu thật trước sản xuất: 50 · thiết kế riêng: 50–100 (80 cho mẫu Gym riêng) · màu hoặc vải ngoài bảng: 30 |
| `/chinh-sach-dai-ly` | Đại lý: từ 10 sản phẩm |
| Bài feedback (04, tư liệu gốc) | "Từ 10 áo trở lên, không giới hạn số lượng" |
| Trang Gym, Pilates, Yoga, Áo gió (code) | "Tư vấn theo mẫu, theo dòng vải" (không nêu số) |
| 27 #4 | 10 · 30 · 50 · 50–100 · 80, **chưa quyết** |

**Vì sao rủi ro cao:** khách gọi đến với kỳ vọng "10 sản phẩm" cho một mẫu thiết kế riêng sẽ gặp con số khác. Đây là lời hứa thương mại hiển thị trên mọi trang danh mục. Báo cáo 20/11 (H5) xếp đây là nguyên nhân AI trả lời không nhất quán.
**Người quyết *(đề xuất)*:** trưởng kinh doanh đề xuất, BĐH duyệt.
**Câu hỏi:**
1. MOQ công khai áp dụng theo trường hợp nào: (a) mẫu và vải có sẵn, (b) đổi màu hoặc vải ngoài bảng, (c) thiết kế riêng, (d) đơn có may mẫu trước? Mỗi trường hợp là bao nhiêu?
2. MOQ 80 cho mẫu Gym riêng đã được ai duyệt và duyệt ngày nào? Có áp dụng cho Yoga, Pilates, Pickleball không?
3. MOQ có khác nhau theo dòng vải hay loại sản phẩm (áo, legging, polo, đồ doanh nghiệp, quà tặng) không?
4. MOQ đại lý (10) có còn hiệu lực không?

---

### CF-05 · Thời gian sản xuất — **Cao**

| Nguồn | Giá trị |
|---|---|
| B2BInfoStrip (mọi danh mục) | 7–12 ngày |
| `/huong-dan-dat-hang:262` | 3–7 ngày làm việc "tùy số lượng và độ phức tạp" |
| `/gioi-thieu` (bản 24/9, theo 19) | Mẫu có sẵn, kể cả in logo: trong 3 ngày · gia công mẫu: 2 ngày từ khi chốt rập |
| 09 | 2–3 ngày (mẫu sẵn) · 10–12 ngày (mẫu mới) · "cam kết 7 ngày" cho 100 áo gấp |
| 36 (theo báo cáo 20/11) | 3–5 / 7–10 ngày |
| 19 §3 (kịch bản sales) | Đủ vải: 10–15 (có thể 7–10) · phải nhập vải hoặc màu: 15–20 · mùa cao điểm, đơn nhỏ: 12–15 (không kể Chủ nhật) · may mẫu: 5–7 (có thể 2–3) |
| 33 (sales) | Màu khác, số lượng ít: 7–10 ngày |
| 13 (Pilates) | Cấm viết "giao 2–3 ngày" |
| 27 #5 | 3 · 2–3 · 5–7 · 7–10 · 10–15 · 12–15 · 15–20, **chưa quyết** |

**Vì sao rủi ro cao:** hai con số khác nhau (7–12 và 3–7) có thể cùng hiện trên một hành trình người dùng. Chưa rõ thời gian tính từ mốc nào (câu Q1 gửi ngày 08/11).
**Người quyết *(đề xuất)*:** trưởng sản xuất cùng kinh doanh đề xuất, BĐH duyệt.
**Câu hỏi:**
1. Tiến độ công khai cho từng loại đơn là bao nhiêu: (a) mẫu có sẵn kèm in logo, (b) may mới đủ vải, (c) phải nhập vải hoặc màu, (d) đặt lại đồng bộ?
2. Tiến độ tính từ mốc nào: duyệt maket, nhận cọc hay duyệt áo mẫu? Tính ngày làm việc hay ngày lịch?
3. Mùa cao điểm có công bố tiến độ riêng không?
4. Có cho phép dùng chữ "cam kết" với tiến độ không, hay chỉ viết "dự kiến"?

---

### CF-06 · Tỷ lệ đặt cọc — **Cao** *(phát hiện mới, báo cáo 20/11 chưa nêu)*

| Nguồn | Giá trị |
|---|---|
| 28 §3.5, §7.4 | **50%** sau khi xác nhận maket. 28 ghi rõ: "Không được tự ý thay đổi tỷ lệ đặt cọc 50%", và liệt kê 30%, 40% là cách viết **sai**. |
| `/huong-dan-dat-hang:235` | "Đặt cọc từ **30% – 50%** giá trị đơn hàng" |
| `/huong-dan-dat-hang:125` (cùng trang, bước 3) | "Đặt cọc **theo thỏa thuận**" |

**Vì sao rủi ro cao:** đây là điều khoản tài chính đang công khai. Chính trang hướng dẫn tự mâu thuẫn, và cũng trái với tài liệu nội bộ.
**Người quyết *(đề xuất)*:** kế toán và BĐH.
**Câu hỏi:**
1. Tỷ lệ cọc chính thức là 50% cố định, hay một khoảng 30–50% tùy đơn?
2. Có trường hợp ngoại lệ không (khách cũ, doanh nghiệp lớn, có hợp đồng)? Nếu có, có công bố không?
3. Điều kiện hoàn cọc là gì (28 §7 ghi đây là thông tin chưa có)?

---

### CF-07 · Bảo hành — **Cao**

| Nguồn | Giá trị |
|---|---|
| `/chinh-sach-bao-hanh:121` | 30 ngày từ khi nhận hàng, bảo hành 100% chi phí với lỗi do sản xuất |
| `/chinh-sach-doi-tra:156` | 30 ngày từ khi bàn giao |
| Trang `/xuong-may-dong-phuc-univi` (DirectPost trong DB, đối chiếu 08/11) | **60 ngày** |
| 19 §4, 31 (sales và founder) | Logo: 30 ngày 100% · tháng 2–6 hỗ trợ 50% chi phí in lại · sau 12 tháng khách chịu · độ bền 18–24 tháng |
| 01 (cam kết trên `/gioi-thieu` cũ) | "Bảo hành chất lượng áo, logo"; "không tính phí nếu sản phẩm không đạt chuẩn" |
| 27 #16 | Chưa quyết |

**Vì sao rủi ro cao:** hai thời hạn bảo hành (30 và 60 ngày) cùng công khai. Chính sách logo chỉ có trong tài liệu nội bộ và bỏ trống khoảng tháng 7–12.
**Người quyết *(đề xuất)*:** BĐH.
**Câu hỏi:**
1. Thời hạn bảo hành lỗi sản xuất chính thức là 30 hay 60 ngày? Tính từ ngày nhận hay ngày bàn giao?
2. Chính sách bảo hành hình in (30 ngày / 2–6 tháng / sau 12 tháng) có được công bố không? Tháng 7–12 xử lý thế nào?
3. "Không tính phí nếu sản phẩm không đạt chuẩn" áp dụng với tiêu chuẩn nào, quy trình xác nhận ra sao?

---

### CF-08 · Giờ làm việc — **Thấp**

| Nguồn | Giá trị |
|---|---|
| `companyInfo.workingHours` (ghi chú "Chốt 09/11/2026"), schema | T2–T7, 08:00–18:00, Chủ nhật nghỉ |
| 01 §7 | 08:00–18:00, **Thứ 2 – Chủ nhật**, gắn [FACT] |
| 93 bài trong DB | Đã sửa ngày 15/11 |

**Người quyết:** đã quyết ngày 09/11 (anh, marketing). **Câu hỏi:** đồng ý ghi quyết định này vào 27 và cập nhật 01 §7 không?

---

### CF-09 · Số nhân sự may — **Trung bình**

| Nguồn | Giá trị |
|---|---|
| PDF; 03 (tư liệu PDF); `/giai-phap-2s/index.jsx:328, 336` | **100+** thợ |
| 36 §6 | **gần 100** công nhân |
| 03 §1 (cách viết tạm); `CapabilityProfileText.jsx`; `/ho-so-nang-luc` schema | **khoảng 100** thợ |
| 27 #7 | Chưa quyết |

**Người quyết *(đề xuất)*:** trưởng sản xuất xác nhận số, BĐH duyệt công bố.
**Câu hỏi:** số thợ may hiện tại là bao nhiêu? Con số này tính riêng thợ may hay toàn bộ khối sản xuất? Có tính cả phân xưởng không?

---

### CF-10 · Số khách hàng — **Trung bình**

| Nguồn | Giá trị |
|---|---|
| Website (theo 01, 03); 36 | 500+ doanh nghiệp, phòng tập, CLB |
| PDF | "Hàng nghìn" doanh nghiệp, tổ chức, phòng tập |
| `lib/knowledgeBase.ts:435` (mẫu bài cho AI writer) | "**Hàng ngàn** chuỗi phòng tập, CLB và tổ chức" |
| `/gioi-thieu` bản cũ | "Hàng trăm nghìn khách hàng" |
| 27 #8 | 500+ · hàng nghìn · "80% phòng tập VN" (đã loại) |

**Vì sao trung bình:** AI writer đang tự chèn "hàng ngàn" vào bài mới, nên con số chưa duyệt tiếp tục lan ra.
**Người quyết *(đề xuất)*:** BĐH.
**Câu hỏi:** số khách hàng tổ chức đã phục vụ là bao nhiêu, tính đến ngày nào? Có tính khách cá nhân hay nhóm nhỏ không? Có dữ liệu CRM để làm căn cứ không?

---

### CF-11 · Sản lượng đã bàn giao — **Trung bình**

| Nguồn | Giá trị |
|---|---|
| 03 §1; 36 | "Hơn 100.000 sản phẩm trong hơn một năm" cho mảng thể thao |
| Bài feedback (04, tư liệu gốc) | "Hơn 5 vạn chiếc áo" |
| Trang sản phẩm AG18 | "Đã bán 1.500+" |

**Câu hỏi:** hai con số 100.000 và 5 vạn thuộc hai giai đoạn khác nhau, hay một trong hai đã lỗi thời? "Hơn một năm" tính từ tháng nào? Con số 1.500+ trên AG18 lấy từ đâu?
**Người quyết *(đề xuất)*:** trưởng kinh doanh.

---

### CF-12 · Cách viết diện tích và công suất — **Trung bình**

| Nguồn | Giá trị |
|---|---|
| Quyết định BĐH 08/11 | "**khoảng** 2.000 m²", "**khoảng** 100.000 sản phẩm/tháng" |
| `/gioi-thieu`, `CapabilityProfileText` | Có chữ "khoảng" |
| Gift, Teambuilding, Vest, Workwear, Polo, Shirt pillar (code) | "2.000 m²", **không có "khoảng"**. Polo và Shirt còn kèm câu "Năng lực thương mại **được xác nhận**". |
| `/giai-phap-2s` | "Hệ thống xưởng may 2.000m²" |
| 01 tư liệu gốc | "**Trên** 2.000m²", "**gần** 100.000" |
| PDF; `CapabilityProfileText` | "Trên 4.000 sản phẩm/ngày" (4.000 × 30 = 120.000/tháng; 4.000 × 25 = 100.000/tháng. 03 coi là "tương đương") |
| 09 | Cấm dùng "1.000m²" và "50.000" |

**Câu hỏi:** chữ "khoảng" có bắt buộc ở mọi nơi không? Có cho phép viết "trên 4.000 sản phẩm/ngày" song song không? Câu "được xác nhận" có được dùng không?
**Người quyết:** BĐH (đã duyệt con số; cách viết cần xác nhận lại).

---

### CF-13 · Tỷ lệ elastane — **Trung bình**

| Nguồn | Giá trị |
|---|---|
| 05 §1, §6 (nguồn chuẩn vải) | 7–14% tùy dòng vải |
| DB sản phẩm (sửa 15/11) | "7–14% tùy dòng vải" |
| 09 (bảng FAQ) | "spandex 20–25%" |
| Tài liệu cũ | 12–25%, 15–20% |
| 27 #1 | Chưa quyết |

**Câu hỏi:** có dòng sản phẩm nào (ví dụ legging, bra) dùng vải có elastane 20–25% không thuộc hệ 5 dòng không? Nếu không, có xác nhận bảng thông số ở 05 là con số công bố duy nhất không?
**Người quyết *(đề xuất)*:** R&D hoặc founder.

---

### CF-14 · Mã UNI COOL PIQUÉ: mất lưu vết — **Thấp**

| Nguồn | Giá trị |
|---|---|
| 27 #3 hiện tại | "UNIA114 (website) · UNIA114 (tài liệu)": hai vế giống hệt nhau |
| 05 §1, ghi chú | "UNIA114 (website) / UNIA114 (tài liệu)" kèm [CẦN XÁC MINH] |
| Ghi nhận ngày 14–15/11 | Đã chốt UNIA114. DB sửa từ giá trị cũ "UNIA14". |

**Vấn đề:** dòng 27 #3 trông như vẫn mâu thuẫn nhưng không còn cho thấy giá trị cũ là gì. Nhiều khả năng một lần thay thế hàng loạt đã sửa cả hai vế. Đây là lỗi lưu vết, không phải lỗi dữ liệu.
**Câu hỏi:** đồng ý ghi vào cột quyết định của 27 #3 là "UNIA114 (chốt 14/11; giá trị cũ UNIA14)" không?

---

### CF-15 · Tên vải và dòng sản phẩm ngoài hệ 5 dòng — **Trung bình**

| Tên | Nguồn | Tình trạng |
|---|---|---|
| UNI BLENDED, UNI DRY PRO | Tài liệu cũ; 27 #2 | Đã bỏ khỏi trang Gym (05/11); các nơi khác chưa quyết |
| UNI POWERZIP | 18 §4 [FACT – cần đối chiếu]; 27 #20 | Đã bỏ khỏi trang Gym (05/11) |
| UniPick, UniFlow | Báo cáo 20/11; 27 #20 | Chưa quyết |
| Cotton 100%, Polyester (PET), Piquecool | 01; 17 §2 | Chưa có thông số |
| "Lacoste USA" | 01; 17 §2 | Tên thương hiệu của bên thứ ba |
| "Lascote thể thao" | 14 (APL06, APL08); DB `material` của 2 sản phẩm | Có thể là lỗi chính tả của "Lacoste" |

**Câu hỏi:** những tên nào còn là tên thương mại đang bán? Vải dùng cho polo doanh nghiệp ngoài COOL PIQUÉ và ELITE có thông số không? "Lacoste USA" và "Lascote" chỉ loại vải nào?
**Người quyết *(đề xuất)*:** founder hoặc R&D, cùng kinh doanh.

---

### CF-16 · Chữ "độc quyền" — **Cao**

| Nguồn | Cách dùng |
|---|---|
| 02 §5; 05 §4 | **Cấm**, thay bằng "do Univi phát triển" |
| 36 §1.2, §1.4, §6 | "Độc quyền công nghệ UNI DRY", "sở hữu độc quyền công nghệ xử lý vật liệu" |
| 37 | "Vải độc quyền" |
| PDF (theo 03) | Đồng phục, phụ kiện "độc quyền" |
| Bài feedback (04) | "Chất liệu Uni Super Cool – đột phá, độc quyền tại thị trường Việt Nam" |
| DB sản phẩm | Đã gỡ ngày 15/11 |
| 27 #10 | Chưa quyết |

**Vì sao rủi ro cao:** có rủi ro pháp lý quảng cáo nếu không có văn bằng bảo hộ.
**Người quyết *(đề xuất)*:** người phụ trách pháp lý.
**Câu hỏi:** Univi có văn bằng bảo hộ (sáng chế, kiểu dáng, nhãn hiệu) hoặc hợp đồng độc quyền với nhà cung cấp vải nào không? Nếu không, có xác nhận cấm hẳn chữ "độc quyền" ở mọi kênh, kể cả PDF và bài feedback cũ, không?

---

### CF-17 · Căn cứ pháp lý chữ TIÊN PHONG — **Cao**

| Nguồn | Giá trị |
|---|---|
| 02 §1 | Bắt buộc dùng TIÊN PHONG trong câu định vị. Tự ghi chú: [CẦN XÁC MINH] căn cứ theo Luật Quảng cáo. |
| Quyết định 08/11 | Giữ nguyên văn câu định vị |
| 27 #11 | "Chưa có tài liệu", chưa quyết |
| Code: biến thể đang lưu hành | "là đơn vị TIÊN PHONG cung cấp…" (Gym, Pilates, DN, `/gioi-thieu`) · "**định hướng** TIÊN PHONG…" (TheThaoPillarPage) · "là TIÊN PHONG cung…" (CollectionHero, thiếu chữ "đơn vị") · "tiên phong cung cấp giải pháp đồng phục Pickleball / Running / MMA…" (CategoryPageTemplate) |

**Vì sao rủi ro cao:** chữ này xuất hiện trên mọi pillar, có thể bị coi là tuyên bố so sánh nếu không có căn cứ. Câu định vị cũng đã trôi thành ít nhất 4 biến thể.
**Người quyết *(đề xuất)*:** người phụ trách pháp lý (căn cứ), anh (biến thể câu chữ).
**Câu hỏi:**
1. Có tài liệu nào làm căn cứ cho "tiên phong" không (mốc thời gian, sản phẩm đầu tiên, giải thưởng, xác nhận bên thứ ba)?
2. Nếu không có, giữ chữ TIÊN PHONG như định hướng thương hiệu, hay chuyển sang cách viết "định hướng tiên phong"?
3. Các biến thể ngắn ở trên có được phép không, hay chỉ dùng câu nguyên văn ở 02 §1?

---

### CF-18 · "Số 1 / hàng đầu / dẫn đầu" — **Trung bình**

| Nguồn | Giá trị |
|---|---|
| 02 §3 (M1) | Cấm |
| PDF (tầm nhìn) | "Số 1 đồng phục thể thao tại Việt Nam", "biểu tượng sáng tạo hàng đầu" |
| 01 tư liệu gốc | "Dẫn đầu Việt Nam", "lựa chọn hàng đầu" [CẦN XÁC MINH] |
| Ghi nhận ngày 08/11 | "Hàng đầu" ở 4 vị trí trên site; đã gỡ khỏi `/gioi-thieu`; các vị trí khác chưa rõ |

**Câu hỏi:** đồng ý đưa yêu cầu gỡ "số 1, hàng đầu" vào đợt phát hành lại PDF (CF-28) không? Có cần rà toàn bộ bài viết trong DB không?
**Người quyết:** đã có quy tắc M1; việc áp dụng thuộc anh (marketing).

---

### CF-19 · "Tiết kiệm 40–50%", "giá tận xưởng" — **Trung bình**

| Nguồn | Giá trị |
|---|---|
| 02 §5 (M3) | Cấm |
| 36 §1.4, VRIO C3, §5 | "Chi phí thấp hơn thị trường 40–50%" |
| Bài feedback (04: Bloom, Mysterise, The One Kickfit; video) | "Tiết kiệm tới 40–50%", "giá gốc tận xưởng" |
| PDF | "Giá thành cạnh tranh nhất so với chất lượng" |

**Câu hỏi:** các trang `/feedback/...` trên live có còn câu "40–50%" không? (Lần này chưa kiểm tra.) Nếu còn, có duyệt sửa nội dung trong DB không?
**Người quyết:** đã có quy tắc M3; việc áp dụng thuộc anh.

---

### CF-20 · Mục "Đã được chứng minh" của doc 36 — **Trung bình**

| Doc 36 §9.2 xếp vào "Proven" | Mâu thuẫn với |
|---|---|
| Xưởng 2.000 m² tại Đan Phượng, phân xưởng Hải Dương | P-01 (Chương Mỹ, BĐH 08/11); 27 #6 |
| MOQ từ 10 sản phẩm, "được công bố đồng nhất trên mọi hồ sơ" | C-01 → C-03; 27 #4 |
| QCVN "kiểm chứng được bằng giấy tờ pháp lý của viện kiểm nghiệm" | T-16: repo không có phiếu kết quả nào |
| "Dự án hoàn thành làm case study" | K-12: chưa có case study có số liệu |
| Hơn 100.000 sản phẩm bàn giao | CF-11 |

Thêm vào đó, 36 dùng "độc quyền" và "40–50%", hai từ mà 02 cấm.

**Vì sao trung bình:** 36 là tài liệu [NỘI BỘ] nhưng là đầu vào cho chiến lược và có thể được đưa cho AI làm ngữ cảnh.
**Câu hỏi:** có đồng ý gắn nhãn cho 36 rằng mục §9.2 "Proven" không còn hiệu lực về dữ kiện, và 27, 02, 05 được ưu tiên hơn không? (Register này **không sửa 36**.)
**Người quyết *(đề xuất)*:** anh (marketing) hoặc BĐH.

---

### CF-21 · Chức danh founder — **Thấp**

| Nguồn | Giá trị |
|---|---|
| `companyInfo.founder.jobTitle`, DB `authors` (15/11), 26 §1 | Co-Founder Univi Sport |
| Giá trị cũ (ghi nhận 09/11) | "Đồng sáng lập & CEO" (companyInfo cũ) · "Founder Univi Sport" (DB cũ) · "Đồng Sáng Lập" (bài sáng lập) |
| Doc ngoài (09/11) | "Giám đốc Phát triển Sản phẩm", không có nguồn |

**Người quyết:** đã quyết ngày 15/11. **Câu hỏi:** Trần Hiền có giữ chức danh pháp lý nào ở Unicore Holdings cần thể hiện không? Đồng sáng lập còn lại là ai, và có công bố không?

---

### CF-22 · Email công khai — **Thấp**

| Nguồn | Giá trị |
|---|---|
| `companyInfo.email`, footer (mailto) | dongphucunivi@gmail.com |
| Schema Organization | Cố ý bỏ email |
| 01 §7 | [CẦN XÁC MINH] "website đang ẩn email" |
| 27 #15 | Chưa quyết |

**Câu hỏi:** có công bố email này không? Có dự định dùng email theo tên miền (@dongphucunivi.com) không?
**Người quyết *(đề xuất)*:** anh (marketing).

---

### CF-23 · TikTok — **Thấp**

| Nguồn | Giá trị |
|---|---|
| Code, schema (14/11) | @dongphucunivi |
| 01 §7 | @dongphucunivi (menu) và @dongphucthethao.univi (footer), [CẦN XÁC MINH] |
| 27 #14 | Chưa ghi quyết định |

**Người quyết:** đã quyết ngày 14/11. **Câu hỏi:** tài khoản @dongphucthethao.univi sẽ xử lý thế nào: đóng, chuyển hướng hay giữ làm kênh phụ?

---

### CF-24 · Số năm kinh nghiệm — **Thấp**

| Nguồn | Giá trị |
|---|---|
| 03 §1 | 9+ năm |
| 36 §6 | 9 năm |
| `/gioi-thieu` | Tự tính bằng năm hiện tại − 2017 (sẽ thành 10 năm khi sang 2027) |
| `/ho-so-nang-luc` schema | "hơn ${years} năm" |
| Ghi nhận 08/11 | Trang DN vẫn ghi cứng "9+ năm" |

**Câu hỏi:** tính kinh nghiệm từ 2017 (thành lập Bảo Phong Evenes) có đúng ý không? Có nên thống nhất cách viết "thành lập năm 2017" thay cho số năm không?

---

### CF-25 · Hai bộ giá trị cốt lõi — **Thấp**

| Nguồn | Giá trị |
|---|---|
| 01 §5 | Chân thành · Trách nhiệm · Kỷ luật · Sáng tạo · Quyết liệt |
| 01 tư liệu gốc | Nghiên cứu · Chuyên dụng · Chất lượng · Trải nghiệm · Đồng hành |
| 36 §5 | "Hệ thống 5 giá trị cốt lõi nội bộ" (không liệt kê) |

**Câu hỏi:** bộ nào là giá trị cốt lõi chính thức? Bộ còn lại là "triết lý sản phẩm" hay đã bị thay?

---

### CF-26 · Dấu "!" trong slogan — **Thấp**

| Nguồn | Giá trị |
|---|---|
| `companyInfo.slogan`; 01 §1 | YOUR UNIFORM, YOUR BRAND**!** |
| Tư liệu gốc 01, 02 | YOUR UNIFORM, YOUR BRAND |

**Câu hỏi:** slogan chính thức có dấu "!" không (bao gồm cả trên logo và bao bì)?

---

### CF-27 · Vai trò domain dongphucunivi.vn — **Trung bình**

| Nguồn | Giá trị |
|---|---|
| 01 §7 | Cả .com và .vn đều được liệt kê; "Phân vai hai domain: [CẦN XÁC MINH]" |
| 17 §4 | .com đã có đủ trang doanh nghiệp; cần chốt vai trò .vn để tránh hai domain cạnh tranh |
| 27 #13 | Chưa quyết |

**Câu hỏi:** dongphucunivi.vn hiện đang chạy nội dung gì? Có nên chuyển 301 về .com, hay giữ làm site riêng cho mảng doanh nghiệp? Hai site có dùng chung tên entity, địa chỉ và số điện thoại không?
**Người quyết *(đề xuất)*:** BĐH + SEO.

---

### CF-28 · Hồ sơ năng lực PDF lỗi thời — **Cao**

| PDF đang ghi (theo 03, 04 và ghi nhận 09/11) | Giá trị hiện hành |
|---|---|
| Pháp nhân: Công ty TNHH Bảo Phong Evenes | Unicore Holdings (L-01) |
| Xưởng: Đan Phượng | Chương Mỹ (P-01) |
| "Huyndai TC" | Hyundai Thành Công (K-05) |
| Ảnh chú thích "Xưởng may Wego" | Chưa rõ (27 #22) |
| "100+ thợ", "100% đầu ra" | Chưa quyết (CF-09, P-13) |
| Tầm nhìn "số 1", "hàng đầu"; "giá thành cạnh tranh nhất" | Bị cấm (M1, M3) |
| "Đồng phục, phụ kiện độc quyền" | Bị cấm (CF-16) |
| "Hàng nghìn doanh nghiệp" | Chưa quyết (CF-10) |

**Vì sao rủi ro cao:** file được tải về, chuyển tiếp cho khách B2B và có thể được AI trích dẫn. Bản HTML trên `/ho-so-nang-luc` đã khác PDF, nên hai bản trên cùng một trang đang mâu thuẫn nhau.
**Người quyết *(đề xuất)*:** BĐH.
**Câu hỏi:** có phát hành lại PDF không, và ai chịu trách nhiệm? Trong lúc chờ, có giữ PDF cũ trên website không? Ảnh "Xưởng may Wego" có phải xưởng của Univi không?

---

### CF-29 · "Xưởng may" trong title và schema — **Trung bình**

| Nguồn | Giá trị |
|---|---|
| 02 §3 (M2) | Không định nghĩa Univi là "xưởng may"; chỉ dùng làm từ khóa |
| `pages/index.js:43` (title trang chủ) | "Đồng Phục Univi: **Xưởng May** Đồng Phục Thể Thao Tại Hà Nội" |
| `_app.js:88` (schema description) | "**Xưởng thiết kế và sản xuất** đồng phục thể thao…" |
| Báo cáo 20/11 (H2) | Đánh đổi: "xưởng may" có thể đang mang traffic thương mại. Cần dữ liệu GSC trước khi đổi. |

**Câu hỏi:** M2 có áp dụng cho title SEO trang chủ không, hay title được xem là "dùng làm từ khóa" nên được phép? Có chờ dữ liệu GSC trước khi quyết không?
**Người quyết *(đề xuất)*:** anh (marketing) + SEO.

---

### CF-30 · Thời gian R&D — **Thấp**

| Nguồn | Giá trị |
|---|---|
| 03 §1; 37 | "Hơn 2 năm" nghiên cứu chất liệu |
| 03 §1 (ghi chú) | "Không dùng hơn 4 năm", tức từng có bản ghi "hơn 4 năm" |
| Bài feedback | "Nhiều năm nghiên cứu và thử nghiệm" |

**Câu hỏi:** R&D chất liệu bắt đầu từ năm nào? (Con số "hơn 2 năm" viết cứng sẽ lỗi thời theo thời gian.)

---

### CF-33 · Tên khách hàng chưa đủ căn cứ — **Trung bình**

| Tên | Căn cứ hiện có |
|---|---|
| Gtel, HVNest, NetViet TV, Xanh SM | Chỉ xuất hiện trong **tên mẫu sản phẩm** trên website (04 §2) |
| Vietnam Post, VMMAF/LION, Thành Công asset co., Jumping Festival 2026 | Chỉ có trong một brief ngoài (09/11), **không có** trong PDF |
| Toàn bộ khách ở K-05, K-08 | Đã công khai, nhưng **quyền dùng logo chưa xác nhận** |

**Câu hỏi:** những tên này có phải khách hàng đã phục vụ, và có được phép nêu tên không? Đã có khách nào đồng ý cho dùng logo hoặc làm case study chưa?
**Người quyết *(đề xuất)*:** trưởng kinh doanh.

---

### CF-34 · Chính sách mẫu và mockup — **Trung bình**

| Nguồn | Giá trị |
|---|---|
| Website (theo 19, 20) | Thiết kế, tư vấn concept, mockup **miễn phí** |
| 36 §1.4; 09 | Mockup "**trong 1 giờ**" [CẦN XÁC MINH] |
| 19 §2 (sales) | May áo mẫu thật trước sản xuất: MOQ 50 |
| 19 §1 | Khách nhận áo mẫu để duyệt lần cuối trước khi sản xuất toàn bộ đơn |
| 27 #16; sales | Mẫu vải miễn phí |
| 06 | `/bang-mau` có nút yêu cầu nhận mẫu vải |

**Câu hỏi:** áo mẫu có tính phí không? Có cần số lượng tối thiểu không? Mẫu vải có miễn phí và giao tận nơi không? Có cam kết thời gian gửi mockup không?
**Người quyết *(đề xuất)*:** trưởng kinh doanh.

---

### CF-35 · Miễn phí giao hàng — **Trung bình**

| Nguồn | Giá trị |
|---|---|
| 19 §4 | Giao hàng toàn quốc [FACT]; miễn phí giao hàng [CẦN XÁC MINH] |
| 18 §4 (POWERZIP) và mẫu nội dung sản phẩm (18, dòng 87–105) | "Miễn phí giao hàng toàn quốc", "freeship toàn quốc" |
| 28 §7 | Chính sách giao hàng miễn phí: chưa có |
| 27 #16 | Chưa quyết |

**Câu hỏi:** có miễn phí giao hàng không? Nếu có, điều kiện là gì (giá trị đơn, khu vực)? Có cần rà các trang sản phẩm đang ghi "freeship" không?
**Người quyết *(đề xuất)*:** BĐH.

---

### CF-36 · Bảng quyết định 27 đang trống — **Cao (về quy trình)**

- Theo 00 §2, cột "Quyết định" của `27-can-xac-minh.md` là nguồn có thẩm quyền cao nhất. Cột này đang **trống cả 25 dòng**.
- Ít nhất 8 quyết định đã được đưa ra ngoài file (xem truth register §9). Vì không được ghi vào 27, các file cũ (01, 09, 36) vẫn được hiểu là "có hiệu lực", và AI hoặc người viết đọc chúng sẽ đưa lỗi cũ quay lại.
- Một số mâu thuẫn mới không có dòng trong 27: CF-01, CF-02, CF-06 (cọc), giờ làm việc, công suất, chức danh founder, CF-29, CF-33, CF-35.

**Câu hỏi:**
1. Ai là người được ghi quyết định vào 27?
2. Có đồng ý bổ sung các dòng còn thiếu vào 27 không?
3. Sau khi 27 có quyết định, có giao việc đồng bộ 01, 02 (tư liệu gốc), 09, 36, PDF, `lib/knowledgeBase.ts` và `pages/api/ai/generate.ts` không? (Register này không thực hiện việc đó.)

---

## 3. Thứ tự đề xuất để xin quyết định

Thứ tự này chỉ là đề xuất, dựa trên mức rủi ro và việc nội dung đang công khai.

| Đợt | Mục | Người cần hỏi *(đề xuất)* |
|---|---|---|
| 1 | CF-04 MOQ · CF-05 Tiến độ · CF-06 Đặt cọc · CF-07 Bảo hành | Trưởng kinh doanh, trưởng sản xuất, kế toán → BĐH |
| 2 | CF-01 Tên thương hiệu · CF-02 Quan hệ pháp nhân · CF-03 Địa điểm xưởng · CF-27 Domain .vn | BĐH, pháp lý |
| 3 | CF-16 Độc quyền · CF-17 TIÊN PHONG | Pháp lý |
| 4 | CF-28 PDF · CF-09 Nhân sự · CF-10 Số khách hàng · CF-11 Sản lượng · CF-33 Tên khách hàng | BĐH, kinh doanh |
| 5 | Các mục mức Thấp, ghi các quyết định đã có vào 27 (CF-36) | Anh (marketing) |

---

## 4. Giới hạn

- Giá trị ở cột nguồn lấy từ `docs/knowledge/` và code local ngày 21/11/2026. Lần này không crawl site live.
- Giá trị trong PDF, trang xưởng (DB) và các trang `/feedback` lấy qua tài liệu 03, 04 và ghi nhận ngày 08–09/11. Lần này không mở lại.
- Các quyết định trích từ phiên làm việc trước không có văn bản lưu trong repo. Chỉ ghi ngày theo nhật ký.
- Register này không sửa tài liệu nguồn, không sửa code, không deploy và không tự duyệt bất kỳ giá trị nào.
