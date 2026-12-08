# Gộp 3 URL trùng hub → pillar (08/12/2026)

| URL cũ | Đích |
|---|---|
| /dong-phuc-the-thao-chuyen-dung-univi (bài cấp gốc) | /dong-phuc-the-thao |
| /bai-viet/dong-phuc-the-thao-chuyen-dung-hieu-suat-cao-tu-univi | /dong-phuc-the-thao |
| /bai-viet/xuong-may-dong-phuc-the-thao-univi-2000m2-tai-ha-noi | /xuong-may-dong-phuc-univi |

Redirect: `lib/siloRedirects.js` (enabled) → 301 trong next.config.js, tự loại khỏi sitemap-posts và khối bài cùng chủ đề.
Bài cũ giữ nguyên trong DB. Đối chiếu số liệu với `docs/knowledge/27-can-xac-minh.md`, `03-nang-luc-san-xuat.md`, `05-chat-lieu-vai.md`, `20-faq.md`.

## Đã chép sang /dong-phuc-the-thao (components/univisport/bai-viet/TheThaoPillarPage.jsx)

- FAQ "Vải đồng phục Univi có an toàn cho da không?" — QCVN 01:2017/BCT (formaldehyde, amin thơm azo). [FACT] 20-faq.md.
- Link tới /chat-lieu-vai (thông số từng dòng vải) và /xuong-may-dong-phuc-univi (mục 11.2).

## Đã chép sang /xuong-may-dong-phuc-univi (scripts/merge-xuong-may-2026-12-08.cjs)

- Danh sách 5 nhóm lỗi QC (sau Bước 4) + ảnh máy in/dập logo.
- Mục mới "6. Checklist trước khi đặt may" (brief + 5 câu hỏi cho xưởng) + ảnh bàn tư vấn mẫu vải.
- Ảnh R&D chất liệu trước khối 5 dòng vải.

## Không chép — trang đích đã có

Diện tích 2.000m², công suất ~100.000 SP/tháng, UNI DRY, 5 dòng vải kèm mã/thành phần (FabricCardComponent, FabricCatalogView), gợi ý vải theo bộ môn, 2S Uniform, case khách hàng, tái đặt mẫu cũ, máy 4 kim 6 chỉ.

## Không chép — số liệu chưa xác minh (27-can-xac-minh.md)

| Claim trong bài cũ | Mục |
|---|---|
| Spandex 20–25%, áo 90–100g (mâu thuẫn bảng thông số 7–14%, 180 GSM) | #1 |
| UNI BLENDED, thành phần "38C/62P, 58P/42N" | #2 |
| MOQ 10 / 80 chiếc; giao 2–3 ngày / 10–12 ngày | #4, #5 |
| Xưởng ở Đan Phượng (bài khác ghi Chương Mỹ) | #6 |
| Khô 10–15 phút, bền 200–300 lần giặt, UPF 40+ | #9 |
| "Độc quyền", "không bao giờ thấm ngược" | #10 |
| "Hơn 8 năm" (chuẩn: 9+ năm), "13+ chuỗi" | 03-nang-luc |

## Còn tồn trên trang đích /xuong-may-dong-phuc-univi (không do đợt gộp này)

Alt ảnh đầu bài ghi "Đan Phượng" trong khi thân bài ghi Chương Mỹ (#6); "gần 100 công nhân" (#7); "bền màu 200–300 lần giặt", "giữ form 2–3 năm" (#9); "UNI DRY độc quyền" (#10); "bảo hành 60 ngày hình in" (#16); MOQ và tiến độ (#4, #5). Sửa sau khi chốt các mục trong 27-can-xac-minh.md.
