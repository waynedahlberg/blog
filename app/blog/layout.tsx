import type { ReactNode } from "react";
import "./article.css";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <div className="blog">{children}</div>;
}
