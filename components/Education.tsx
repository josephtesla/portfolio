"use client";

import { Reveal } from "./shared/Reveal";
import { SectionHeader } from "./shared/SectionHeader";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-t border-line py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="Education" />

        <Reveal className="mt-16 max-w-3xl">
          <div className="flex flex-col justify-between gap-6 border border-line p-8 md:flex-row md:items-center md:p-10">
            <div>
              <p className="font-display text-3xl">{education.school}</p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {education.degree} · {education.period}
              </p>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {education.honors}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
