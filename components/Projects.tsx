"use client";

import { Reveal } from "./shared/Reveal";
import { SectionHeader } from "./shared/SectionHeader";
import { projects } from "@/lib/data";

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="scroll-mt-24 border-t border-line py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="Selected Projects" />

        <Reveal className="mt-16" y={48}>
          <article className="group border border-line p-8 transition-colors duration-500 hover:border-accent/40 md:p-14">
            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.25em] text-muted">
              <span>
                <span className="text-accent">Featured</span> — {featured.year}
              </span>
              <span>{featured.category}</span>
            </div>

            <h3 className="mt-8 font-display text-5xl leading-none md:text-7xl">
              {featured.title}
            </h3>

            <p className="mt-8 max-w-3xl leading-relaxed text-muted">{featured.summary}</p>

            {featured.stats && (
              <div className="mt-12 grid gap-px bg-line sm:grid-cols-3">
                {featured.stats.map((stat) => (
                  <div key={stat} className="bg-bg p-6 transition-colors duration-500 group-hover:bg-surface">
                    <p className="font-mono text-xs leading-relaxed tracking-[0.1em] text-ink/90">
                      {stat}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-12 flex flex-wrap gap-2">
              {featured.tech.map((t) => (
                <span
                  key={t}
                  className="border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-ink"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        </Reveal>

        <Reveal className="mt-6 grid gap-6 md:grid-cols-2" stagger={0.1}>
          {rest.map((project) => (
            <article
              key={project.title + project.year}
              className="border border-dashed border-line p-10"
            >
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
                {project.category} — <span className="text-accent">{project.year}</span>
              </p>
              <h3 className="mt-6 font-display text-3xl">{project.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{project.summary}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
