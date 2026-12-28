import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { ArticleShell } from "@/components/blog/article-shell";
import { getPostMeta, listPostSlugs } from "@/lib/posts";

type PageProps = {
  params: Promise<{ slug: string }>;
};

async function loadPostComponents(slug: string) {
  const file = path.join(
    process.cwd(),
    "content",
    "posts",
    slug,
    "mdx-components.ts"
  );
  if (!fs.existsSync(file)) return {};
  const mod = await import(`@/content/posts/${slug}/mdx-components`);
  return mod.components ?? {};
}

export function generateStaticParams() {
  return listPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!listPostSlugs().includes(slug)) return {};
  const post = getPostMeta(slug);
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  if (!listPostSlugs().includes(slug)) notFound();

  const post = getPostMeta(slug);
  const mdx = await import(`@/content/posts/${slug}/index.mdx`);
  const Content = mdx.default;
  const Hero = mdx.Hero as (() => ReactNode) | undefined;
  const extras = await loadPostComponents(slug);

  return (
    <ArticleShell post={post} hero={Hero ? <Hero /> : null}>
      <Content components={extras} />
    </ArticleShell>
  );
}
