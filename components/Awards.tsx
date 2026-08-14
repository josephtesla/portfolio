"use client";

import { Reveal } from "./shared/Reveal";
import { SectionHeader } from "./shared/SectionHeader";
import { awards } from "@/lib/data";

export function Awards() {
  return (
    <section id="awards" className="scroll-mt-24 border-t border-line py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="Awards & Recognition" title="Proof of work." />

        <div className="mt-16">
          {awards.map((award, i) => (
            <Reveal key={award.title} delay={i * 0.04}>
              <div className="group grid gap-4 border-b border-line py-8 transition-all duration-300 hover:pl-4 md:grid-cols-12 md:items-baseline md:gap-8">
                <p className="font-mono text-xs tracking-[0.2em] text-accent md:col-span-2">
                  {award.year}
                </p>
                <div className="md:col-span-6">
                  <h3 className="font-display text-2xl md:text-3xl">{award.title}</h3>
                </div>
                <div className="md:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    {award.org}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{award.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
