"use client";

import { Reveal } from "./shared/Reveal";
import { SectionHeader } from "./shared/SectionHeader";
import { about } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="About" />

        <div className="mt-14 max-w-3xl">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              Backend Engineering / Infrastructure / AI Engineering
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 text-xl leading-relaxed text-ink/90 md:text-2xl">
              {about.summary}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
