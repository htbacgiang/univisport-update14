import multiparty from "multiparty";
import { mongooseConnect } from "../../lib/mongoose";
import { uploadToR2 } from "../../lib/r2-upload";
import { isR2Configured } from "../../lib/r2";
import { getServerSession } from "next-auth/next";
import { getToken } from "next-auth/jwt";
import { authOptions } from "./auth/[...nextauth]";

// API này mở cho mọi user đã đăng nhập (ví dụ ảnh đại diện), nên giới hạn thư mục được ghi
const ALLOWED_FOLDERS = new Set([
  "uploads",
  "trang-chu",
  "video-feedback",
  "banner",
  "faq",
  "logo-doi-tac",
  "avatar",
  "lookbook",
  "popup",
]);

export default async function handle(req, res) {
  const session = await getServerSession(req, res, authOptions);
  const token = !session
    ? await getToken({ req, secret: process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET })
    : null;

  if (!session && !token) {
    return res.status(401).json({ error: "Unauthorized: Vui lòng đăng nhập để tải ảnh" });
  }

  if (!isR2Configured()) {
    return res.status(500).json({ error: "Cấu hình Cloudflare R2 chưa đầy đủ trong .env" });
  }

  await mongooseConnect();

  const form = new multiparty.Form({
    maxFilesSize: 15 * 1024 * 1024, // 15MB limit
  });

  try {
    const { fields, files } = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        resolve({ fields, files });
      });
    });

    if (!files?.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Thư mục R2 (tùy chọn) — chỉ nhận thư mục trong danh sách, còn lại vào "uploads"
    const rawFolder = Array.isArray(fields?.folder) ? fields.folder[0] : fields?.folder;
    const folder = ALLOWED_FOLDERS.has(rawFolder) ? rawFolder : "uploads";

    // Upload tuần tự để getUniqueR2Key không cấp trùng tên khi upload nhiều file cùng lúc
    const links = [];
    for (const file of files.file) {
      const { url } = await uploadToR2(
        file.path,
        folder,
        file.originalFilename || undefined,
        file.headers?.["content-type"]
      );
      links.push(url);
    }

    return res.json({ links });

  } catch (err) {
    console.error("Upload R2 lỗi:", err?.message || err);
    return res.status(500).json({ error: err?.message || "Upload thất bại" });
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
};
