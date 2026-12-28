declare module "*.mdx" {
  import type { MDXProps } from "mdx/types";
  import type { ReactNode } from "react";
  import type { PostMeta } from "@/lib/post-meta";

  export const post: Omit<PostMeta, "slug">;
  export function Hero(): ReactNode;
  export default function MDXContent(props: MDXProps): React.ReactElement;
}
