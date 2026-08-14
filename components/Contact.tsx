"use client";

import { Reveal } from "./shared/Reveal";
import { Magnetic } from "./shared/Magnetic";
import { contact, site } from "@/lib/data";

const links = [
  { label: "GitHub", href: site.github, external: true },
  { label: "LinkedIn", href: site.linkedin, external: true },
  { label: "Resume", href: site.resumePath, external: true },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-line py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
            Contact
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-xl text-muted">{contact.sub}</p>
        </Reveal>

        <Reveal delay={0.2} className="mt-14 flex flex-wrap items-center gap-8">
          <Magnetic strength={0.25}>
            <a
              href={`mailto:${site.email}`}
              data-cursor
              className="inline-block border border-line px-10 py-6 font-display text-2xl transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-bg md:text-3xl"
            >
              {site.email}
            </a>
          </Magnetic>
          <div className="flex gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                data-cursor
                className="group relative font-mono text-sm uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-ink"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-full bg-accent transition-transform duration-300 group-hover:scale-x-0 origin-right" />
                <span className="absolute -bottom-1 left-0 h-px w-full scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100 origin-left" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <footer className="mx-auto mt-28 max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 border-t border-line pt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:flex-row">
          <p>© 2026 {site.name} — {site.location}</p>
        </div>
      </footer>
    </section>
  );
}
