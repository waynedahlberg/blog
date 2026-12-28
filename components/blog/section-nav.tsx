"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useFluidHover, useRegisterFluidHoverItem } from "@/hooks/use-fluid-hover";
import { FluidHoverHighlight } from "@/components/fluid-hover-highlight";
import { useHeadings } from "@/components/ui/table-of-contents";
import { tocItemDelay } from "@/components/blog/fade-in";
import { cn } from "@/lib/utils";
import { fontWeights } from "@/lib/font-weight";
import { spring } from "@/lib/springs";
import { usePopupShape } from "@/lib/shape-context";

type SectionNavProps = {
  articleRef: RefObject<HTMLElement | null>;
  className?: string;
  onNavigate?: () => void;
  delayBase?: number;
};

function SectionLink({
  id,
  label,
  index,
  current,
  registerItem,
  onNavigate,
  delay,
}: {
  id: string;
  label: ReactNode;
  index: number;
  current: boolean;
  registerItem: (index: number, element: HTMLElement | null) => void;
  onNavigate?: () => void;
  delay: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  useRegisterFluidHoverItem(registerItem, index, ref);

  return (
    <motion.a
      ref={ref}
      href={`#${id}`}
      aria-current={current ? "location" : undefined}
      onClick={onNavigate}
      initial={reduced ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring.fast, delay }}
    >
      <span className="inline-grid">
        <span
          aria-hidden
          className="invisible col-start-1 row-start-1"
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          {label}
        </span>
        <span
          className="col-start-1 row-start-1"
          style={{
            fontVariationSettings: current
              ? fontWeights.semibold
              : fontWeights.normal,
          }}
        >
          {label}
        </span>
      </span>
    </motion.a>
  );
}

export function SectionNav({
  articleRef,
  className,
  onNavigate,
  delayBase,
}: SectionNavProps) {
  const items = useHeadings(articleRef, "h2");
  const navRef = useRef<HTMLElement>(null);
  const hover = useFluidHover(navRef, { axis: "y", nearest: true });
  const shape = usePopupShape();
  const [currentId, setCurrentId] = useState<string | null>(null);

  useEffect(() => {
    if (items.length === 0) return;

    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);

    const mark = () => {
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const active = atBottom
        ? headings.at(-1)
        : headings.filter((heading) => heading.getBoundingClientRect().top <= 120).at(-1) ??
          headings[0];
      setCurrentId(active?.id ?? items[0]?.id ?? null);
    };

    mark();
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    return () => {
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", mark);
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav
      ref={navRef}
      aria-label="On this page"
      className={cn("section-nav relative", className)}
      {...hover.handlers}
    >
      <FluidHoverHighlight hover={hover} className={cn("z-0 bg-hover", shape.bg)} />
      {items.map((item, index) => (
        <SectionLink
          key={item.id}
          id={item.id}
          label={item.label}
          index={index}
          current={currentId === item.id}
          registerItem={hover.registerItem}
          onNavigate={onNavigate}
          delay={tocItemDelay(index, delayBase)}
        />
      ))}
    </nav>
  );
}
