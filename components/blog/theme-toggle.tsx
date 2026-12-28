"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { useIcons } from "@/lib/icon-context";

const subscribe = () => () => {};

export function ThemeCta({
  lightLabel = "Try light mode",
  darkLabel = "Try dark mode",
}: {
  lightLabel?: string;
  darkLabel?: string;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const dark = mounted && resolvedTheme === "dark";
  const next = dark ? "light" : "dark";

  return (
    <Button
      type="button"
      variant="secondary"
      onClick={() => setTheme(next)}
    >
      {next === "light" ? lightLabel : darkLabel}
    </Button>
  );
}

export function ThemeToggle({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const icons = useIcons();
  const dark = mounted && resolvedTheme === "dark";
  const next = dark ? "light" : "dark";
  const aria = label ?? `Switch to ${next} mode`;

  return (
    <Tooltip content={aria}>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className={className}
        aria-label={aria}
        onClick={() => setTheme(next)}
        leadingIcon={dark ? icons.sun : icons.moon}
      />
    </Tooltip>
  );
}
