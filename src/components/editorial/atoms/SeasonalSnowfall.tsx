"use client";

import { useEffect, useState } from "react";

const SNOWFALL_DEADLINE_MS = new Date("2026-12-28T23:59:59+07:00").getTime();

interface FlakeSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  driftPx: number;
  opacity: number;
  isGlyph: boolean;
}

const FLAKES: FlakeSpec[] = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  leftPct: ((i * 29 + 7) % 96) + 2,
  sizePx: 4 + (i % 5) * 1.6,
  durationSec: 8 + (i % 7) * 1.35,
  delaySec: -((i * 1.7) % 12),
  driftPx: ((i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 10)),
  opacity: 0.4 + (i % 5) * 0.11,
  isGlyph: i % 5 === 0,
}));

export function SeasonalSnowfall() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    if (Date.now() <= SNOWFALL_DEADLINE_MS) {
      setActive(true);
    }
  }, []);

  if (!active) return null;

  return (
    <div className="ed-snowfall" aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className={`ed-snowflake ${flake.isGlyph ? "ed-snowflake--glyph" : ""}`}
          style={
            {
              left: `${flake.leftPct}%`,
              width: flake.isGlyph ? "auto" : `${flake.sizePx}px`,
              height: flake.isGlyph ? "auto" : `${flake.sizePx}px`,
              fontSize: flake.isGlyph ? `${flake.sizePx + 6}px` : undefined,
              opacity: flake.opacity,
              animationDuration: `${flake.durationSec}s`,
              animationDelay: `${flake.delaySec}s`,
              "--snow-drift": `${flake.driftPx}px`,
            } as React.CSSProperties
          }
        >
          {flake.isGlyph ? "❄" : null}
        </span>
      ))}
    </div>
  );
}
