"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { IndexIntro } from "@/components/blog/index-intro";
import { useIcons } from "@/lib/icon-context";

export function IndexShell({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const icons = useIcons();

  return (
    <div className="shell">
      <aside className="rail">
        <IndexIntro />
      </aside>

      <header className="topbar">
        <Link href="/blog" className="index-mobile-brand">
          Design
        </Link>
        <span className="menu">
          <Tooltip content={drawerOpen ? "Close menu" : "Open menu"}>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              leadingIcon={drawerOpen ? icons.x : icons.menu}
              onClick={() => setDrawerOpen((open) => !open)}
            />
          </Tooltip>
        </span>
      </header>

      <div className="drawer" hidden={!drawerOpen}>
        <IndexIntro />
      </div>

      <main>{children}</main>
    </div>
  );
}
