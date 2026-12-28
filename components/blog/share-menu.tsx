"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownContent,
  DropdownTrigger,
} from "@/components/ui/dropdown";
import { MenuItem } from "@/components/ui/menu-item";
import { useIcons } from "@/lib/icon-context";

export function ShareMenu({ title }: { title: string }) {
  const icons = useIcons();
  const [copied, setCopied] = useState(false);

  return (
    <DropdownMenu>
      <DropdownTrigger
        render={
          <Button variant="secondary" trailingIcon={icons["chevron-down"]}>
            Share
          </Button>
        }
      />
      <DropdownContent align="end" side="bottom">
        <MenuItem
          index={0}
          icon={icons.copy}
          label={copied ? "Copied" : "Copy link"}
          onSelect={async () => {
            try {
              await navigator.clipboard.writeText(window.location.href);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1100);
            } catch {
              setCopied(false);
            }
          }}
        />
        <MenuItem
          index={1}
          icon={icons.mail}
          label="Email"
          onSelect={() => {
            const subject = encodeURIComponent(title);
            const body = encodeURIComponent(window.location.href);
            window.location.href = `mailto:?subject=${subject}&body=${body}`;
          }}
        />
      </DropdownContent>
    </DropdownMenu>
  );
}
