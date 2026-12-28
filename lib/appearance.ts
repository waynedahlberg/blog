export type Appearance = "light" | "dark";

type AppearanceChangeHost = {
  reducedMotion: boolean;
  startViewTransition?: (apply: () => void) => void;
};

export function nextAppearance(current: string | undefined): Appearance {
  return current === "dark" ? "light" : "dark";
}

export function applyAppearanceClass(next: Appearance, root: { classList: DOMTokenList }) {
  root.classList.toggle("dark", next === "dark");
}

export function runAppearanceChange(
  apply: () => void,
  host: AppearanceChangeHost
) {
  if (!host.reducedMotion && host.startViewTransition) {
    try {
      host.startViewTransition(apply);
      return;
    } catch {
      apply();
      return;
    }
  }
  apply();
}

export function appearanceChangeHost(): AppearanceChangeHost {
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const startViewTransition =
    typeof document !== "undefined" && "startViewTransition" in document
      ? (apply: () => void) => {
          document.startViewTransition(apply);
        }
      : undefined;
  return { reducedMotion, startViewTransition };
}
