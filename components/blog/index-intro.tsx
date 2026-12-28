"use client";

import Link from "next/link";
import { FadeIn, postReveal } from "@/components/blog/fade-in";

const year = new Date().getFullYear();

export function IndexIntro() {
  return (
    <div className="index-intro">
      <FadeIn delay={postReveal.rail}>
        <div className="index-intro-copy">
          <h1>Design & Engineering</h1>
          <p className="text-pretty">
            Notes on type, color, and the reading column — a small set of pages
            about how interfaces hold together on the web.
          </p>
        </div>
      </FadeIn>
      <FadeIn delay={postReveal.toc}>
        <nav aria-label="Site">
          <ul className="index-nav">
            <li>
              <Link href="/blog" aria-current="page">
                Blog
              </Link>
            </li>
          </ul>
        </nav>
      </FadeIn>
      <FadeIn delay={postReveal.share}>
        <p className="index-copy">© {year}</p>
      </FadeIn>
    </div>
  );
}
