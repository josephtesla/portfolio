"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className }: MarqueeProps) {
  const track = useRef<HTMLDivElement>(null);
  const row = [...items, ...items];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = track.current;
      if (!el) return;
      const tween = gsap.to(el, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
      return () => {
        tween.kill();
      };
    },
    { scope: track }
  );

  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <div ref={track} className="flex w-max whitespace-nowrap">
        {row.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="mr-14 flex items-center gap-14 font-display text-4xl italic text-ink/70 md:text-6xl"
          >
            {item}
            <span className="font-mono text-sm not-italic text-accent">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
