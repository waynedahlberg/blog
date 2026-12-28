"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { FadeIn, postReveal } from "@/components/blog/fade-in";
import { SectionNav } from "@/components/blog/section-nav";
import { ShareMenu } from "@/components/blog/share-menu";
import { useIcons } from "@/lib/icon-context";
import type { PostMeta } from "@/lib/post-meta";

type ArticleShellProps = {
  post: PostMeta;
  hero?: ReactNode;
  children: ReactNode;
};

export function ArticleShell({ post, hero, children }: ArticleShellProps) {
  const articleRef = useRef<HTMLElement>(null);
  const [articleReady, setArticleReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const icons = useIcons();
  const ArrowLeft = icons["arrow-left"];

  return (
    <div className="shell">
      <aside className="rail">
        <FadeIn delay={postReveal.rail}>
          <Link href="/blog" className="back">
            <ArrowLeft size={16} strokeWidth={1.5} />
            Design
          </Link>
        </FadeIn>
        {articleReady ? <SectionNav articleRef={articleRef} /> : null}
      </aside>

      <header className="topbar">
        <span className="menu">
          <Tooltip content={drawerOpen ? "Close menu" : "Open menu"}>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              leadingIcon={drawerOpen ? icons.x : icons.menu}
              onClick={() => setDrawerOpen((open) => !open)}
            />
          </Tooltip>
        </span>
      </header>

      <div className="drawer" hidden={!drawerOpen}>
        {articleReady ? (
          <SectionNav
            articleRef={articleRef}
            onNavigate={() => setDrawerOpen(false)}
          />
        ) : null}
      </div>

      <main>
        <div className="post">
          <div className="mast">
            <h1>{post.title}</h1>
            <FadeIn delay={postReveal.share}>
              <ShareMenu title={post.title} />
            </FadeIn>
          </div>
          {hero ? <FadeIn delay={postReveal.hero}>{hero}</FadeIn> : null}
          <FadeIn delay={postReveal.body}>
            <article
              ref={(node) => {
                articleRef.current = node;
                setArticleReady(Boolean(node));
              }}
            >
              {children}
            </article>
          </FadeIn>
          {(post.creditsHeading || post.credits) && (
            <FadeIn delay={postReveal.credits}>
              <footer className="credits">
                {post.creditsHeading ? <h5>{post.creditsHeading}</h5> : null}
                {post.credits ? <p>{post.credits}</p> : null}
              </footer>
            </FadeIn>
          )}
        </div>
      </main>
    </div>
  );
}
