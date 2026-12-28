import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parsePostFrontmatter } from "./post-meta.ts";

describe("parsePostFrontmatter", () => {
  it("reads title, description, and date from YAML", () => {
    const source = `---
title: Building glass for the web
description: A reading column and a sticky section list.
date: 2026-12-28
creditsHeading: Design reference
credits: Layout measured from a public editorial page.
---

# ignored
`;

    assert.deepEqual(parsePostFrontmatter(source, "building-glass"), {
      slug: "building-glass",
      title: "Building glass for the web",
      description: "A reading column and a sticky section list.",
      date: "2026-12-28",
      creditsHeading: "Design reference",
      credits: "Layout measured from a public editorial page.",
    });
  });

  it("rejects a file with no frontmatter", () => {
    assert.throws(
      () => parsePostFrontmatter("# Hello\n", "empty"),
      /missing YAML frontmatter/
    );
  });
});
