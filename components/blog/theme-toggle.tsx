"use client";

import { Button } from "@/components/ui/button";
import { useToggleAppearance } from "@/components/blog/appearance-toggle";

export function ThemeCta({
  lightLabel = "Try light mode",
  darkLabel = "Try dark mode",
}: {
  lightLabel?: string;
  darkLabel?: string;
}) {
  const { dark, toggle } = useToggleAppearance();

  return (
    <Button type="button" variant="secondary" onClick={toggle}>
      {dark ? lightLabel : darkLabel}
    </Button>
  );
}
