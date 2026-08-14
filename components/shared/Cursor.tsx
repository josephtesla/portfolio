"use client";

import { useRef } from "react";
import { gsap, useGSAP, hasFinePointer, prefersReducedMotion } from "@/lib/gsap";

export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!hasFinePointer() || prefersReducedMotion()) return;
      const dotEl = dot.current;
      const ringEl = ring.current;
      if (!dotEl || !ringEl) return;

      gsap.set([dotEl, ringEl], { xPercent: -50, yPercent: -50, autoAlpha: 0 });

      const dx = gsap.quickTo(dotEl, "x", { duration: 0.12, ease: "power3.out" });
      const dy = gsap.quickTo(dotEl, "y", { duration: 0.12, ease: "power3.out" });
      const rx = gsap.quickTo(ringEl, "x", { duration: 0.5, ease: "power3.out" });
      const ry = gsap.quickTo(ringEl, "y", { duration: 0.5, ease: "power3.out" });

      let visible = false;
      const move = (e: PointerEvent) => {
        if (!visible) {
          visible = true;
          gsap.to([dotEl, ringEl], { autoAlpha: 1, duration: 0.3 });
        }
        dx(e.clientX);
        dy(e.clientY);
        rx(e.clientX);
        ry(e.clientY);
      };

      const over = () =>
        gsap.to(ringEl, {
          scale: 2.6,
          borderColor: "rgba(201, 184, 150, 0.9)",
          duration: 0.35,
        });
      const out = () =>
        gsap.to(ringEl, {
          scale: 1,
          borderColor: "rgba(237, 237, 236, 0.35)",
          duration: 0.35,
        });

      const attach = () => {
        document
          .querySelectorAll("a, button, [data-cursor]")
          .forEach((el) => {
            el.addEventListener("pointerenter", over);
            el.addEventListener("pointerleave", out);
          });
      };
      attach();

      window.addEventListener("pointermove", move);
      window.addEventListener("load", attach);

      return () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("load", attach);
        document
          .querySelectorAll("a, button, [data-cursor]")
          .forEach((el) => {
            el.removeEventListener("pointerenter", over);
            el.removeEventListener("pointerleave", out);
          });
      };
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden [@media(pointer:fine)]:block"
    >
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent" />
      <div
        ref={ring}
        className="absolute left-0 top-0 h-8 w-8 rounded-full border border-ink/35"
      />
    </div>
  );
}
