import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";

function isExternalHref(href: string | undefined) {
  return Boolean(href && /^https?:\/\//.test(href));
}

const components = {
  a: ({ href, children, ...props }: ComponentPropsWithoutRef<"a">) => (
    <a
      href={href}
      {...(isExternalHref(href)
        ? { target: "_blank", rel: "noreferrer" }
        : {})}
      {...props}
    >
      {children}
    </a>
  ),
  em: ({ className, ...props }: ComponentPropsWithoutRef<"em">) => (
    <em className={className ?? "accent"} {...props} />
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
