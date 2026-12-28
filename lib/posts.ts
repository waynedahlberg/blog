import fs from "node:fs";
import path from "node:path";
import { parsePostFrontmatter, type PostMeta } from "@/lib/post-meta";

const postsRoot = path.join(process.cwd(), "content", "posts");

export type { PostMeta };

export function listPostSlugs(): string[] {
  if (!fs.existsSync(postsRoot)) return [];
  return fs
    .readdirSync(postsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((slug) =>
      fs.existsSync(path.join(postsRoot, slug, "index.mdx"))
    );
}

export function getPostMeta(slug: string): PostMeta {
  const file = path.join(postsRoot, slug, "index.mdx");
  const source = fs.readFileSync(file, "utf8");
  return parsePostFrontmatter(source, slug);
}

export function listPosts(): PostMeta[] {
  return listPostSlugs()
    .map(getPostMeta)
    .sort((a, b) => b.date.localeCompare(a.date));
}
