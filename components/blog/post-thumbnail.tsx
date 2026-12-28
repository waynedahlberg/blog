import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";

export async function PostThumbnail({ slug }: { slug: string }) {
  const file = path.join(
    process.cwd(),
    "content",
    "posts",
    slug,
    "thumbnail.tsx"
  );
  if (!fs.existsSync(file)) {
    return <div className="index-thumb" aria-hidden />;
  }
  const mod = await import(`@/content/posts/${slug}/thumbnail`);
  const Thumbnail = mod.Thumbnail as () => ReactNode;
  return <Thumbnail />;
}
