"use client";

import { Reveal } from "./Reveal";

interface SectionHeaderProps {
  kicker: string;
  title?: string;
  className?: string;
}

export function SectionHeader({ kicker, title, className }: SectionHeaderProps) {
  return (
    <Reveal className={className}>
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
        {kicker}
      </p>
      {title ? (
        <h2 className="mt-5 font-display text-4xl leading-none md:text-6xl">{title}</h2>
      ) : null}
      <div className="mt-10 h-px w-full bg-line" />
    </Reveal>
  );
}
