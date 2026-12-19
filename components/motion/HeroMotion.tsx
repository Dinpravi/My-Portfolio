"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Scroll-linked camera for the hero. Targets elements marked with data-hero="…".
 * The load-in animation is CSS (in Hero), so it never flashes before hydration.
 */
export function HeroMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const part = (name: string) => section.querySelector(`[data-hero="${name}"]`);
    const media = gsap.matchMedia();

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        cine: "(min-width: 64rem) and (min-height: 38.75rem)",
      },
      (context) => {
        const { motion, cine } = context.conditions as { motion: boolean; cine: boolean };
        if (!motion) return;

        const timeline = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.6 },
        });

        // Camera pushes toward the desk while the frame lags behind the page.
        timeline.to(part("camera"), { scale: cine ? 1.08 : 1.05, yPercent: cine ? 12 : 6 }, 0);

        if (cine) {
          timeline
            .to(part("content"), { y: -80, opacity: 0, duration: 0.6 }, 0.05)
            .to(part("chips"), { y: -140, opacity: 0, duration: 0.6 }, 0)
            .to(part("veil"), { opacity: 0.9 }, 0);
        }
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-ink">
      {children}
    </section>
  );
}
