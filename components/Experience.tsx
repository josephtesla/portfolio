"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Reveal } from "./shared/Reveal";
import { SectionHeader } from "./shared/SectionHeader";
import { experience } from "@/lib/data";

export function Experience() {
  const scope = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = line.current;
      if (!el) return;
      gsap.fromTo(
        el,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: scope.current,
            start: "top 60%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        }
      );
    },
    { scope }
  );

  return (
    <section ref={scope} id="experience" className="scroll-mt-24 border-t border-line py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="Experience" />

        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
                  Career
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Experience at multiple startups across United States, UK, Canada and
                  Nigeria — now building travel infrastructure at Hostelworld.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="relative lg:col-span-8">
            <div className="absolute left-2 top-0 h-full w-px bg-line" aria-hidden="true" />
            <div ref={line} className="absolute left-2 top-0 h-full w-px bg-accent" aria-hidden="true" />

            {experience.map((role, i) => (
              <Reveal key={role.company} delay={i * 0.05} className="relative pl-10">
                <div className="pb-16">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 h-4 w-4 rounded-full border border-line bg-bg"
                  />
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    {role.period}
                  </p>
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="font-display text-3xl md:text-4xl">{role.company}</h3>
                    <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                      {role.role}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted/70">
                    {role.location}
                  </p>
                  <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
                    {role.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {role.tech.map((t) => (
                      <span
                        key={t}
                        className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted transition-colors duration-300 hover:border-accent/40 hover:text-ink"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
