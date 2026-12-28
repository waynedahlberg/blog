import type { ReactNode } from "react";
import { AppearanceToggle } from "@/components/blog/appearance-toggle";
import "./article.css";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="blog">
      {children}
      <AppearanceToggle />
    </div>
  );
}
