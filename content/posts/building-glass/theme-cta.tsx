"use client";

import { ThemeCta } from "@/components/blog/theme-toggle";

export function PostThemeCta() {
  return (
    <div className="cta">
      <div>
        <h2 className="text-balance">Compare the two themes</h2>
        <p className="text-pretty">Switch the paper and ink colors while keeping the type and spacing in place.</p>
      </div>
      <ThemeCta />
    </div>
  );
}
