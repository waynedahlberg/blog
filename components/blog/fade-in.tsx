"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { spring } from "@/lib/springs";

export const postReveal = {
  rail: 0.04,
  toc: 0.08,
  tocStep: 0.04,
  share: 0.06,
  hero: 0.1,
  body: 0.14,
  credits: 0.18,
  appearance: 0.12,
} as const;

export function tocItemDelay(index: number, base?: number) {
  return (base ?? postReveal.toc) + index * postReveal.tocStep;
}

type FadeInProps = {
  delay?: number;
  children: ReactNode;
  className?: string;
};

export function FadeIn({ delay = 0, children, className }: FadeInProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring.moderate, delay }}
    >
      {children}
    </motion.div>
  );
}
