"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfter({
  before,
  after,
  label,
}: {
  before: StaticImageData;
  after: StaticImageData;
  label: string;
}) {
  const [pos, setPos] = useState(50);
  const sizes = "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw";

  return (
    <div className="group relative aspect-square overflow-hidden rounded-2xl bg-ink-100 select-none">
      <Image src={after} alt={`${label} — after cleaning`} fill sizes={sizes} placeholder="blur" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={`${label} — before cleaning`} fill sizes={sizes} placeholder="blur" className="object-cover" />
      </div>

      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-ink-950/70 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ink-900 uppercase backdrop-blur-sm">
        After
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgb(6_19_31/0.15)]"
        style={{ left: `${pos}%` }}
        aria-hidden
      >
        <span className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink-900 shadow-lg ring-1 ring-ink-950/10 transition-transform group-hover:scale-110 group-has-focus-visible:ring-2 group-has-focus-visible:ring-glass-600">
          <MoveHorizontal className="size-4" />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${label}: drag to compare before and after`}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
