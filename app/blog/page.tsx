import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/blog/fade-in";
import { IndexShell } from "@/components/blog/index-shell";
import { PostThumbnail } from "@/components/blog/post-thumbnail";
import { listPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Design & Engineering",
  description: "Notes on type, color, and the reading column.",
};

export default function BlogIndexPage() {
  const posts = listPosts();

  return (
    <IndexShell>
      <ul className="index-posts">
        {posts.map((post, index) => (
          <li key={post.slug}>
            <FadeIn delay={0.1 + index * 0.06}>
              <Link href={`/blog/${post.slug}`} className="index-card">
                <PostThumbnail slug={post.slug} />
                <div className="index-card-body">
                  <h2>{post.title}</h2>
                  <p>{post.description}</p>
                </div>
              </Link>
            </FadeIn>
          </li>
        ))}
      </ul>
    </IndexShell>
  );
}
