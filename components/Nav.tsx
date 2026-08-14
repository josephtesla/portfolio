"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Magnetic } from "./shared/Magnetic";
import { navLinks, site } from "@/lib/data";

export function Nav() {
  const header = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useGSAP(
    () => {
      const el = header.current;
      if (!el) return;

      ScrollTrigger.create({
        start: 80,
        end: "max",
        onToggle: (self) => el.classList.toggle("nav-scrolled", self.isActive),
      });

      gsap.utils.toArray<HTMLElement>("section[id]").forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) setActive(section.id);
          },
        });
      });

      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);
      return () => window.removeEventListener("load", onLoad);
    },
    { scope: header }
  );

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    if (prefersReducedMotion()) {
      window.location.hash = href;
      return;
    }
    gsap.to(window, {
      scrollTo: { y: href, offsetY: 72 },
      duration: 1,
      ease: "power3.inOut",
    });
  };

  return (
    <>
      <header
        ref={header}
        className="nav-scrolled fixed inset-x-0 top-0 z-50 border-b border-transparent transition-colors duration-300"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a
            href="#top"
            onClick={(e) => handleClick(e, "#top")}
            className="font-mono text-sm tracking-[0.2em] text-ink"
          >
            GJ<span className="text-accent">.</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Magnetic key={link.href} strength={0.3}>
                <a
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className={`relative font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                    active === link.href.slice(1) ? "text-accent" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                </a>
              </Magnetic>
            ))}
            <Magnetic strength={0.3}>
              <Link
                href="/blog"
                className="font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-ink"
              >
                Blog
              </Link>
            </Magnetic>
            <Magnetic strength={0.3}>
              <a
                href={site.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                Resume
              </a>
            </Magnetic>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`h-px w-6 bg-ink transition-transform duration-300 ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-6 bg-ink transition-transform duration-300 ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-bg px-6 transition-all duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-6">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              style={{ transitionDelay: open ? `${i * 50 + 100}ms` : "0ms" }}
              className={`font-display text-5xl transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              <span className="mr-4 font-mono text-sm text-accent">0{i + 1}</span>
              {link.label}
            </a>
          ))}
          <Link
            href="/blog"
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? `${navLinks.length * 50 + 100}ms` : "0ms" }}
            className={`font-display text-5xl transition-all duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <span className="mr-4 font-mono text-sm text-accent">
              0{navLinks.length + 1}
            </span>
            Blog
          </Link>
          <a
            href={site.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            style={{ transitionDelay: open ? `${(navLinks.length + 1) * 50 + 100}ms` : "0ms" }}
            className={`mt-4 w-fit border border-line px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] transition-all duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Resume
          </a>
        </nav>
      </div>
    </>
  );
}
