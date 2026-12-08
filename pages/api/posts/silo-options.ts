// GET /api/posts/silo-options — gợi ý cho ô Silo ở form dashboard (chỉ admin).
// Trả về cluster đang dùng theo từng silo và danh sách trang cha có thể chọn
// (pillar trong lib/siloConfig.js + bài có siloRole = Sub-pillar). Chỉ đọc DB.
import type { NextApiHandler } from "next";
import db from "../../../utils/db";
import Post from "../../../models/Post";
import { requireAdmin } from "../../../lib/adminAuth";
import { SILOS, OTHER_SPORT_PILLARS, ROLE_SUB_PILLAR } from "../../../lib/siloConfig";
import { postPath } from "../../../lib/slugFixes";

const handler: NextApiHandler = async (req, res) => {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  if (!(await requireAdmin(req, res))) return;

  try {
    await db.connectDb();
    const rows = await Post.aggregate([
      { $match: { silo: { $exists: true, $ne: null }, cluster: { $nin: [null, ""] } } },
      { $group: { _id: { silo: "$silo", cluster: "$cluster" } } },
    ]);
    const clusters: Record<string, string[]> = {};
    rows.forEach((r: any) => {
      (clusters[r._id.silo] ||= []).push(r._id.cluster);
    });
    Object.values(clusters).forEach((list) => list.sort((a, b) => a.localeCompare(b, "vi")));

    const subPillars = await Post.find({ siloRole: ROLE_SUB_PILLAR, isDraft: { $ne: true } })
      .select("slug title silo isDirectPost")
      .lean();

    const parents: { url: string; label: string; silo: string }[] = [];
    SILOS.forEach((s: any) => {
      if (s.pillarUrl) parents.push({ url: s.pillarUrl, label: `Pillar: ${s.pillarName}`, silo: s.key });
    });
    Object.entries(OTHER_SPORT_PILLARS).forEach(([url, name]) =>
      parents.push({ url, label: `Pillar: ${name}`, silo: "the-thao-khac" })
    );
    subPillars.forEach((p: any) =>
      parents.push({ url: postPath(p), label: `Sub-pillar: ${p.title}`, silo: p.silo })
    );

    res.json({ clusters, parents });
  } catch (error) {
    console.error("silo-options:", error);
    res.status(500).json({ error: "Lỗi máy chủ!" });
  }
};

export default handler;
