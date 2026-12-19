"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Reveal for the architecture principles: cards rise in once, cascading across the row.
 * The diagrams animate themselves (InteractiveDiagram).
 */
export function ArchitectureMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        wide: "(min-width: 64rem)",
        medium: "(min-width: 40rem)",
      },
      (context) => {
        const { motion, wide, medium } = context.conditions as { motion: boolean; wide: boolean; medium: boolean };
        if (!motion) return;

        const columns = wide ? 4 : medium ? 2 : 1;
        gsap.utils.toArray<HTMLElement>('[data-arch="principle"]', root).forEach((card, index) => {
          if (card.getBoundingClientRect().top < window.innerHeight * 0.85) return;
          gsap
            .timeline({
              delay: (index % columns) * 0.12,
              defaults: { ease: "power3.out", duration: 0.7 },
              scrollTrigger: { trigger: card, start: "top 88%", once: true },
            })
            .from(card, { opacity: 0, y: 40 })
            .from(card.querySelectorAll('[data-arch="icon"]'), { opacity: 0, scale: 0.5, rotate: -20, ease: "back.out(2)" }, "<0.15")
            .from(card.querySelectorAll("h3, p"), { opacity: 0, y: 10, stagger: 0.08 }, "<0.1");
        });
      },
    );

    return () => media.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
