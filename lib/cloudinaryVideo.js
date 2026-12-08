// Chèn tham số nén/thu nhỏ vào URL video Cloudinary, để trình duyệt không phải
// tải file gốc (video BEST-SELLER gốc ~15 MB). Không phải URL Cloudinary thì trả nguyên.
const CLOUDINARY_VIDEO_RE =
  /^(https?:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/)(?:[^/]*\/)*?(v\d+\/[^?#]+)$/;

function splitCloudinaryVideo(src) {
  if (typeof src !== "string") return null;
  const match = src.trim().match(CLOUDINARY_VIDEO_RE);
  if (!match) return null;
  return { base: match[1], publicPath: match[2] };
}

// Ví dụ: cloudinaryVideoUrl(url, { width: 720, quality: "auto:eco" })
// → .../video/upload/w_720,c_limit,q_auto:eco,vc_auto/v123/abc.mp4
export function cloudinaryVideoUrl(src, { width = 720, quality = "auto" } = {}) {
  const parts = splitCloudinaryVideo(src);
  if (!parts) return src;
  return `${parts.base}w_${width},c_limit,q_${quality},vc_auto/${parts.publicPath}`;
}

// Poster = khung hình tại giây thứ `second` của chính video, dạng ảnh nhẹ.
// Không phải URL Cloudinary thì trả `fallback`.
export function cloudinaryVideoPoster(src, { width = 720, second = 1, fallback } = {}) {
  const parts = splitCloudinaryVideo(src);
  if (!parts) return fallback;
  const publicPath = parts.publicPath.replace(/\.[a-z0-9]+$/i, "");
  return `${parts.base}so_${second},w_${width},c_limit,q_auto,f_auto/${publicPath}.jpg`;
}
