"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { hero, site } from "@/lib/data";

export function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-kicker", { y: 16, autoAlpha: 0, duration: 0.8 })
        .from(".hero-line-inner", { yPercent: 110, duration: 1.1, stagger: 0.12 }, "-=0.4")
        .from(".hero-word", { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.05 }, "-=0.6")
        .from(".hero-cta", { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, "-=0.4")
        .from(".hero-meta", { autoAlpha: 0, duration: 0.6 }, "-=0.3")
        .from(".hero-scroll", { autoAlpha: 0, duration: 0.6 }, "-=0.2");

      gsap.fromTo(
        ".hero-scroll-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.2,
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true,
          transformOrigin: "top",
        }
      );

      gsap.to(".hero-inner", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope }
  );

  return (
    <section
      ref={scope}
      id="top"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden"
    >
      <div className="hero-inner mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-24 pb-16 text-center">
        <p className="hero-kicker font-mono text-xs uppercase tracking-[0.3em] text-muted">
          {hero.kicker}
        </p>

        <h1 className="mt-8 font-display text-[clamp(2.75rem,7vw,6rem)] leading-[1.05] tracking-tight">
          <span className="block overflow-hidden pb-2">
            <span className="hero-line-inner block whitespace-nowrap">
              {site.firstName} {site.lastName}
              <span className="text-accent">.</span>
            </span>
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-lg text-muted md:text-xl" aria-label={hero.tagline}>
          {hero.words.map((word) => (
            <span key={word} className="hero-word inline-block mr-[0.35em]">
              {word}
            </span>
          ))}
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
          <a
            href={hero.ctaPrimary.href}
            data-cursor
            className="hero-cta group relative font-mono text-sm uppercase tracking-[0.2em] text-ink"
          >
            {hero.ctaPrimary.label}
            <span className="absolute -bottom-1 left-0 h-px w-full bg-accent transition-transform duration-300 group-hover:scale-x-0 origin-right" />
            <span className="absolute -bottom-1 left-0 h-px w-full scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100 origin-left" />
          </a>
          <a
            href={hero.ctaSecondary.href}
            data-cursor
            className="hero-cta border border-line px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:border-accent hover:text-ink"
          >
            {hero.ctaSecondary.label}
          </a>
        </div>

        <div className="hero-meta mt-16 flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {site.availability}
        </div>
      </div>

      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            Scroll
          </span>
          <div className="h-12 w-px overflow-hidden bg-line">
            <div className="hero-scroll-line h-full w-full bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
