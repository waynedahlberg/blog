import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyAppearanceClass,
  nextAppearance,
  runAppearanceChange,
} from "./appearance.ts";

describe("appearance", () => {
  it("flips light and dark", () => {
    assert.equal(nextAppearance("dark"), "light");
    assert.equal(nextAppearance("light"), "dark");
    assert.equal(nextAppearance(undefined), "dark");
  });

  it("toggles the dark class on the root", () => {
    const names = new Set<string>();
    const root = {
      classList: {
        toggle(name: string, force?: boolean) {
          if (name !== "dark") return;
          if (force) names.add(name);
          else names.delete(name);
        },
      },
    };
    applyAppearanceClass("dark", root);
    assert.equal(names.has("dark"), true);
    applyAppearanceClass("light", root);
    assert.equal(names.has("dark"), false);
  });

  it("uses a view transition when motion is allowed", () => {
    const calls: string[] = [];
    runAppearanceChange(() => calls.push("apply"), {
      reducedMotion: false,
      startViewTransition: (apply) => {
        calls.push("transition");
        apply();
      },
    });
    assert.deepEqual(calls, ["transition", "apply"]);
  });

  it("applies immediately when motion is reduced", () => {
    const calls: string[] = [];
    runAppearanceChange(() => calls.push("apply"), {
      reducedMotion: true,
      startViewTransition: (apply) => {
        calls.push("transition");
        apply();
      },
    });
    assert.deepEqual(calls, ["apply"]);
  });
});
