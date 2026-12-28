import Link from "next/link";
import type { Metadata } from "next";
import { listPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Design",
  description: "Notes on type, color, and reading on the web.",
};

export default function BlogIndexPage() {
  const posts = listPosts();

  return (
    <div className="index-list">
      <h1>Design</h1>
      {posts.map((post) => (
        <Link key={post.slug} href={`/blog/${post.slug}`}>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <h2>{post.title}</h2>
          <p>{post.description}</p>
        </Link>
      ))}
    </div>
  );
}

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
