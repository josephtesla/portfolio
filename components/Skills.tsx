"use client";

import { Reveal } from "./shared/Reveal";
import { Marquee } from "./shared/Marquee";
import { SectionHeader } from "./shared/SectionHeader";
import { skillGroups, marqueeItems } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-line py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="Skills" />

        <Reveal className="mt-16 grid gap-px bg-line md:grid-cols-2" stagger={0.08}>
          {skillGroups.map((group) => (
            <div key={group.label} className="bg-bg p-8 md:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                {group.label}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted transition-colors duration-300 hover:border-accent/40 hover:text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      <Marquee items={marqueeItems} className="mt-28 border-y border-line py-10" />
    </section>
  );
}
