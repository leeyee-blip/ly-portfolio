import fs from "fs";
import path from "path";
import matter from "gray-matter";

const WORK_DIR = path.join(process.cwd(), "content/work");

export type WorkType = "article" | "video" | "visual" | "case-study";

export type WorkFrontmatter = {
  title: string;
  type: WorkType;
  summary: string;
  tags: string[];
  date: string;
  coverImage: string;
  externalUrl?: string;
  client?: string;
  featured?: boolean;
};

export type WorkPiece = WorkFrontmatter & {
  slug: string;
  body: string;
};

export function getAllWork(): WorkPiece[] {
  const files = fs.readdirSync(WORK_DIR).filter((f) => f.endsWith(".md"));

  const pieces = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(WORK_DIR, filename), "utf8");
    const { data, content } = matter(raw);
    return { ...(data as WorkFrontmatter), slug, body: content };
  });

  return pieces.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getWorkBySlug(slug: string): WorkPiece | undefined {
  return getAllWork().find((piece) => piece.slug === slug);
}
