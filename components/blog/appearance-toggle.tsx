"use client";

import { useCallback, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { FadeIn, postReveal } from "@/components/blog/fade-in";
import {
  appearanceChangeHost,
  applyAppearanceClass,
  nextAppearance,
  runAppearanceChange,
} from "@/lib/appearance";
import { spring } from "@/lib/springs";
import { useIcons } from "@/lib/icon-context";

const subscribe = () => () => {};
const SHOWN = { opacity: 1, scale: 1, filter: "blur(0px)" };
const HIDDEN = { opacity: 0, scale: 0.6, filter: "blur(4px)" };
const enter = { type: "tween" as const, duration: spring.fast.duration, ease: "easeOut" as const };
const leave = { type: "tween" as const, ...spring.fast.exit, ease: "easeIn" as const };

export function useToggleAppearance() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const dark = mounted && resolvedTheme === "dark";

  const toggle = useCallback(() => {
    const next = nextAppearance(resolvedTheme);
    runAppearanceChange(() => {
      applyAppearanceClass(next, document.documentElement);
      setTheme(next);
    }, appearanceChangeHost());
  }, [resolvedTheme, setTheme]);

  return { dark, mounted, toggle };
}

export function AppearanceToggle() {
  const { dark, toggle } = useToggleAppearance();
  const reduced = useReducedMotion();
  const icons = useIcons();
  const Sun = icons.sun;
  const Moon = icons.moon;
  const aria = `Switch to ${dark ? "light" : "dark"} mode`;

  return (
    <FadeIn delay={postReveal.appearance} className="appearance">
      <Tooltip content={aria}>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={aria}
          onClick={toggle}
        >
          <span className="appearance-glyphs">
            <motion.span
              className="appearance-glyph"
              initial={false}
              animate={dark ? HIDDEN : SHOWN}
              transition={reduced ? { duration: 0 } : dark ? leave : enter}
            >
              <Sun size={20} strokeWidth={1.5} />
            </motion.span>
            <motion.span
              className="appearance-glyph"
              initial={false}
              animate={dark ? SHOWN : HIDDEN}
              transition={reduced ? { duration: 0 } : dark ? enter : leave}
            >
              <Moon size={20} strokeWidth={1.5} />
            </motion.span>
          </span>
        </Button>
      </Tooltip>
    </FadeIn>
  );
}
