// Redirect theo cấu trúc silo (24/11/2026) — nguồn: cột redirect_to / redirect_status của silo-mapping.csv.
// File CommonJS: dùng chung cho next.config.js, trang SSR và script.
//
//  - enabled: true  → next.config.js tạo 301 (bỏ qua nếu source đã khai báo ở chỗ khác trong next.config).
//  - enabled: false → CHỈ khai báo, chưa redirect (wait_for_content_merge). Bật lại bằng tay sau khi gộp nội dung.
//
// Mọi bài là `source` (kể cả đang tắt) bị loại khỏi khối "Bài cùng chủ đề" / "Bài viết liên quan"
// để không đẩy thêm link nội bộ vào URL sắp gộp.
//
// Quy tắc: 1 hop, không loop, không redirect vì slug "gần giống" — chỉ khi đích đã xác minh.

const SILO_REDIRECTS = [
  // ── enable_now (CSV) ──
  {
    source: "/dong-phuc-pt",
    destination: "/bai-viet/dong-phuc-pt-chuyen-nghiep-giai-phap-xay-dung-hinh-anh-huan-luyen-vien-hien-dai",
    enabled: true,
    reason: "CSV enable_now: link nội bộ hỏng (404) trên trang Gym/Doanh nghiệp/Polo",
  },
  {
    source: "/dong-phuc-yoga-pilates",
    destination: "/dong-phuc-yoga",
    enabled: true,
    reason: "CSV enable_now: bản sao danh mục Yoga (đã có từ 07/11/2026)",
  },
  {
    source: "/vai-super-cool-la-gi",
    destination: "/bai-viet/vai-super-cool-la-gi",
    enabled: true,
    reason: "CSV enable_now: bài ở URL gốc (đã có từ 09/11/2026 qua POSTS_MOVED_TO_BLOG)",
  },

  // ── Đã duyệt 24/11/2026: URL cũ 404, đích cùng bài (xác minh trong reports/silo-structure) ──
  {
    source: "/bai-viet/dong-phuc-phong-tap-theo-yeu-cau",
    destination: "/bai-viet/dong-phuc-phong-tap-theo-yeu-cau-7-buoc-trien-khai-dung",
    enabled: true,
    reason: "URL cũ 404; đích trả 200, cùng chủ đề (đặt may đồng phục phòng tập theo yêu cầu)",
  },

  // ── Gộp 08/12/2026: 3 URL "Kiểm GSC" trùng hub (silo-mapping.csv) → pillar. Nội dung mới đã chép sang đích
  //    (reports/silo-merge/2026-12-08-gop-hub-the-thao-xuong-may.md). Bài cũ giữ trong DB. ──
  {
    source: "/dong-phuc-the-thao-chuyen-dung-univi",
    destination: "/dong-phuc-the-thao",
    enabled: true,
    reason: "Trùng hub Thể thao (bài cấp gốc)",
  },
  {
    source: "/bai-viet/dong-phuc-the-thao-chuyen-dung-hieu-suat-cao-tu-univi",
    destination: "/dong-phuc-the-thao",
    enabled: true,
    reason: "Trùng hub Thể thao",
  },
  {
    source: "/bai-viet/xuong-may-dong-phuc-the-thao-univi-2000m2-tai-ha-noi",
    destination: "/xuong-may-dong-phuc-univi",
    enabled: true,
    reason: "Trùng pillar Xưởng may",
  },

  // ── wait_for_content_merge (CSV) — TẮT cho đến khi gộp nội dung ──
  {
    source: "/bai-viet/may-dong-phuc-phong-tap-gym-chuyen-nghiep-univi",
    destination: "/bai-viet/dong-phuc-phong-tap-chuyen-nghiep-cho-gym-fitness",
    enabled: false,
    reason: "Gộp (301) — chờ gộp nội dung",
  },
  {
    source: "/bai-viet/dong-phuc-personal-trainer-chon-ao-phu-hop-cho-pt",
    destination: "/bai-viet/dong-phuc-pt-chuyen-nghiep-giai-phap-xay-dung-hinh-anh-huan-luyen-vien-hien-dai",
    enabled: false,
    reason: "Gộp (301) — chờ gộp nội dung",
  },
  {
    source: "/bai-viet/ao-gym-nam-chuyen-dung",
    destination: "/bai-viet/ao-tap-gym-cho-nam-chon-kieu-form-va-chat-lieu-phu-hop",
    enabled: false,
    reason: "Gộp (301) — chờ gộp nội dung",
  },
  {
    source: "/bai-viet/dong-phuc-yoga-mua-he-6-tieu-chi-cho-studio-nam-2026",
    destination: "/bai-viet/dong-phuc-yoga-mua-he",
    enabled: false,
    reason: "Gộp (301) — chờ gộp nội dung",
  },
  {
    source: "/bai-viet/may-dong-phuc-pickleball-cho-clb-theo-yeu-cau-or-univi",
    destination: "/bai-viet/dong-phuc-pickleball-cho-cau-lac-bo",
    enabled: false,
    reason: "Gộp (301) — chờ gộp nội dung",
  },
  {
    source: "/bai-viet/vai-super-cool-la-gi-cach-chon-cho-dong-phuc",
    destination: "/bai-viet/vai-super-cool-la-gi",
    enabled: false,
    reason: "Gộp (301) — chờ gộp nội dung",
  },
];

/** Redirect đang bật, định dạng next.config.js. */
const enabledSiloRedirects = () =>
  SILO_REDIRECTS.filter((r) => r.enabled).map(({ source, destination }) => ({ source, destination, statusCode: 301 }));

/** Slug /bai-viet/<slug> của mọi URL nguồn (kể cả đang tắt) — loại khỏi khối liên kết tự động. */
const REDIRECT_SOURCE_POST_SLUGS = SILO_REDIRECTS.map((r) => /^\/bai-viet\/([^/]+)$/.exec(r.source))
  .filter(Boolean)
  .map((m) => m[1]);

/** URL nguồn (kể cả đang tắt) — dùng để không tạo link nội bộ tới URL sắp gộp. */
const REDIRECT_SOURCES = SILO_REDIRECTS.map((r) => r.source);

module.exports = { SILO_REDIRECTS, enabledSiloRedirects, REDIRECT_SOURCE_POST_SLUGS, REDIRECT_SOURCES };
