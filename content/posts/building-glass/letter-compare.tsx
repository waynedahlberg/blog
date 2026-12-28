"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function LetterCompare() {
  const [standard, setStandard] = useState(false);

  return (
    <figure className="demo">
      <div className="stage">
        <div className="compare">
          <p className={standard ? "sample default" : "sample"}>Salt Lake City</p>
          <Button
            type="button"
            variant="secondary"
            aria-pressed={!standard}
            onClick={() => setStandard((value) => !value)}
          >
            {standard ? "Show alternate" : "Show default"}
          </Button>
        </div>
      </div>
      <figcaption>
        <p className="text-pretty">Switch between both forms at the same size and weight.</p>
      </figcaption>
    </figure>
  );
}
