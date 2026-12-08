# Bước 7 – Đợt 1: gộp bài trùng Gym, PT, Pickleball (08/12/2026)

16 bài bỏ → 6 bài giữ và 2 trang danh mục. Bảng gộp theo kế hoạch Bước 7 đã duyệt 08/12/2026.
Redirect: `lib/siloRedirects.js` (khối "Đợt 1"). Bài bỏ giữ trong DB, chuyển nháp sau khi deploy và kiểm tra đạt.
Không chép số liệu nằm trong `docs/knowledge/27-can-xac-minh.md`.

| Bài bỏ (`/bai-viet/…`) | Đích | Đã chép |
|---|---|---|
| `3-mau-ao-gym-duoc-ua-chuong-tai-univi` | `20-mau-ao-gym-dep-cho-phong-tap-and-pt-studio-2026` | Không chép (xem dưới) |
| `quan-ao-tap-gym-chuyen-dung-7-tieu-chi-chon-dung-or-univi` | `ao-gym-cach-chon-ao-tap-phu-hop-cho-hlv-va-phong-gym` | Fit body / compression fit (vào 6.2) |
| `ao-gym-chuyen-dung-cho-phong-tap-pt-and-fitness` | như trên | Bảng chọn nhanh 5 dòng vải (5.1), co giãn ≠ hồi form (5.2), nhóm màu basic/performance (6.3), 1 FAQ |
| `ao-gym-hlv-ha-noi-vi-sao-80-phong-tap-chon-univi` | như trên | Không chép: toàn bộ dựa trên claim "80%" và MOQ/tiến độ (#4, #5, #8) |
| `ao-gym-nam-chuyen-dung` | `ao-tap-gym-cho-nam-chon-kieu-form-va-chat-lieu-phu-hop` | Raglan / polo gym / compression (2.5), 8 bước kiểm tra áo + kỹ thuật logo, phản hồi HLV The One Kickfit (link feedback), 2 FAQ |
| `ao-polo-the-thao-cho-hlv-phong-tap-vi-sao-khac-polo-truyen-thong` | `polo-hay-ao-thun-the-thao-phong-tap-univi` | Polo truyền thống bất tiện khi vận động, bảng chọn vải polo, dấu hiệu nên nâng cấp đồng phục HLV |
| `may-dong-phuc-phong-tap-gym-chuyen-nghiep-univi` | `/dong-phuc-gym` | Không chép: bảng "3 dòng vải theo bộ môn" dùng UNI BLENDED (#2); trang đã có FabricCatalogView |
| `dong-phuc-phong-tap-chuyen-nghiep-cho-gym-fitness` (+ URL cấp gốc) | `/dong-phuc-gym` | Mục "Giữ đồng phục đồng bộ khi nhân sự thay đổi" (1.3, 1.4), HLV Group X, 3 FAQ (một mẫu cho tất cả, quản lý size, in tên hay thẻ tên) |
| `dong-phuc-phong-tap-the-duc-univi` | `/dong-phuc-gym` | Không chép: bảng so sánh toàn số liệu chưa xác minh (#1, #9) |
| `dat-may-dong-phuc-gym-so-luong-lon` | `dong-phuc-chuoi-phong-tap` | 4.5 đặt số lượng lớn / nhiều cơ sở (bảng số lượng, size, tiến độ có khoảng đệm, lưu hồ sơ mẫu), 4.6 checklist 9 câu, 1 FAQ |
| `dong-phuc-personal-trainer-chon-ao-phu-hop-cho-pt` | `dong-phuc-pt-chuyen-nghiep-giai-phap-xay-dung-hinh-anh-huan-luyen-vien-hien-dai` | 8.5 một mẫu hay tách vai trò (+ phân biệt PT/nhân viên/hội viên), 8.6 sai lầm khi đặt áo PT, 1 FAQ |
| `may-dong-phuc-pickleball-cho-clb-theo-yeu-cau-or-univi` | `/dong-phuc-pickleball` | Kỹ thuật in/thêu + dữ liệu tên số (mục 11), cách đánh giá xưởng + QCVN 01:2017/BCT (mục 17), 2 FAQ |
| `dong-phuc-pickleball-cho-cau-lac-bo` | `/dong-phuc-pickleball` | Bài kiểm tra mẫu vải 5 bước (mục 8), quy tắc thành viên mới (checklist) |
| `dong-phuc-pickleball-nhom-univi` | `/dong-phuc-pickleball` | Không chép: trang đã có pain points, UniPick, quy trình |
| `dong-phuc-pickleball-univi-kho-thoang-3s-thiet-ke-doc-ban-tu-10-ao` | `/dong-phuc-pickleball` | Không chép: "3 giây", 90–100g, 30–40%, độ bền (#1, #9, #10) |
| `ao-pickleball-8-tieu-chi-lua-chon-cho-nguoi-choi-2026` | `quan-ao-pickleball-2026-chon-sao-cho-dung-khi-ra-san` | 3.5 so sánh áo Pickleball / Tennis, raglan và in chuyển nhiệt |

`3-mau-ao-gym-…` không chép vì 3 mẫu trong bài (PREMI POLY, POWERZIP, BLENDED POLO) là tên chưa xác minh (#2, #20); phần chọn theo vai trò bài đích đã có.

## Sửa thêm trong lượt này

- `polo-hay-ao-thun-the-thao-phong-tap-univi`: thay đoạn số liệu chưa xác minh (spandex 12–25%, 250–300g, khô 10–15 phút, "không bao giờ thấm ngược" — #1, #9, #10) bằng phần định tính của bài gộp.
- Link nội bộ trong code: GymUniviPage (bài nổi bật, link quy trình), PickleballUniviPage (relatedLinks), JumpingUniviPage, `public/llms-full.txt`, `docs/knowledge/23-internal-links.md`.
- `next.config.js`: 3 redirect cũ đổi đích (`/bai-viet/quan-ao-tap-gym-univi`, `/bai-viet/ao-polo-the-thao-cho-hlv-phong-tap`, `/bai-viet/may-dong-phuc-pickleball`); thêm bước nối chuỗi redirect để mọi redirect 1 hop (URL cấp gốc `/dong-phuc-phong-tap-chuyen-nghiep-cho-gym-fitness` → `/dong-phuc-gym`) và dừng build nếu có vòng lặp.
- `lib/siloRedirects.js`: đảo chiều cặp yoga mùa hè (vẫn TẮT, chờ đợt 2) theo kế hoạch.

## Trạng thái production lúc làm (08/12/2026)

Giai đoạn 1 CHƯA lên production: `~/Downloads/univi-redirect-301-404.csv` 11/53, `2026-12-08-gop-hub-the-thao.csv` 0/3.
Nhánh này tạo từ HEAD 8661299 (đã chứa 0a381a8, 901b845, 8661299) nên deploy nhánh = deploy giai đoạn 1 + đợt 1.
Trên dev server local với code nhánh này: 53/53, 3/3, 20/20 (2 dòng của CSV 53 đổi đích có chủ đích — OVERRIDES trong check-redirects-csv.cjs).

## Sau khi deploy

1. Chạy cả 3 file, phải đạt hết: `node scripts/check-redirects-csv.cjs ~/Downloads/univi-redirect-301-404.csv` (53/53), `… reports/redirect-checks/2026-12-08-gop-hub-the-thao.csv` (3/3), `… reports/redirect-checks/2026-12-08-dot1-gym-pt-pickleball.csv` (20/20). Với gộp hub thể thao: sau 3/3 mới chạy `merge-xuong-may-2026-12-08.cjs --draft-old`.
2. `node --env-file=.env scripts/merge-dot1-2026-12-08.cjs --draft-old` — 16 bài bỏ sang nháp.
3. `node --env-file=.env scripts/fix-internal-links.cjs --apply --backup=backups/<thư-mục>` — 2 link trong DB còn trỏ vào bài bỏ (`dong-phuc-fitness-center`, `bao-gia-dong-phuc-the-thao-thang-102026`).
4. GSC: yêu cầu lập chỉ mục `/dong-phuc-gym`, `/dong-phuc-pickleball` và 6 bài giữ.

## Đổi hướng bài `dong-phuc-chuoi-phong-tap` (duyệt 08/12/2026)

Tiêu đề cũ "May Đồng Phục Gym Cho HLV, PT Và Hội Viên" trùng ý định với `/dong-phuc-gym`. Ghi cùng `--apply`:
- Title/H1: "Đồng Phục Chuỗi Phòng Tập: Cách Đồng Bộ Nhiều Cơ Sở"; meta mới theo hướng nhiều cơ sở; slug giữ nguyên.
- Đoạn mở bài mới (khoảng 100 chữ) nói rõ góc chuỗi và link `/giai-phap-2s`: trang 2S giới thiệu gói giải pháp, bài này hướng dẫn triển khai.
- Thân bài cũ (mục 1–3) vẫn viết theo hướng "may đồng phục Gym" chung — nên viết lại dần theo góc chuỗi nếu bài có hiển thị.
