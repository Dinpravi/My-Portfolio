"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** The spine's tip and each chapter's marker share this viewport position, so they stay in step. */
const MARKER = "65%";

/**
 * Scroll animation for the AI journey. Targets elements marked with data-ai="…".
 * A glowing spine draws with scroll and lights each chapter as it arrives; chapters reveal once.
 * The markup is already in its final state, so it reads correctly without JS or with reduced motion.
 */
export function AiJourneyMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        wide: "(min-width: 64rem)",
      },
      (context) => {
        const { motion, wide } = context.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;

        const spine = root.querySelector<HTMLElement>('[data-ai="spine"]')!;
        const tip = root.querySelector('[data-ai="tip"]');
        gsap.set(tip, { opacity: 1 });
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root,
              start: `top ${MARKER}`,
              end: `bottom ${MARKER}`,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(spine, { scaleY: 0 }, { scaleY: 1 }, 0)
          .fromTo(tip, { y: 0 }, { y: () => spine.offsetHeight }, 0);

        root.querySelectorAll<HTMLElement>('[data-ai="stage"]').forEach((stage) => {
          const marker = stage.querySelector<HTMLElement>('[data-ai="marker"]')!;
          const light = (lit: boolean) => (stage.dataset.lit = String(lit));

          ScrollTrigger.create({
            trigger: marker,
            start: `center ${MARKER}`,
            onRefresh: (self) => light(self.scroll() >= self.start),
            onEnter: () => light(true),
            onLeaveBack: () => light(false),
          });

          if (stage.getBoundingClientRect().top < window.innerHeight * 0.85) return;

          const timeline = gsap.timeline({
            defaults: { duration: 0.7, ease: "power3.out" },
            scrollTrigger: { trigger: stage, start: "top 80%", once: true },
          });
          const from = (selector: string, vars: gsap.TweenVars, position?: gsap.Position) => {
            const targets = stage.querySelectorAll(selector);
            if (targets.length) timeline.from(targets, vars, position);
          };

          from('[data-ai="number"]', { opacity: 0, x: wide ? -30 : 0, y: wide ? 0 : 12, duration: 0.9 });
          from('[data-ai="meta"] > :not([data-ai="number"])', { opacity: 0, y: 10, stagger: 0.08 }, "<0.15");
          from('[data-ai="card"]', { opacity: 0, y: 40, duration: 0.8 }, "<0.05");
          from('[data-ai="sweep"]', { scaleX: 0, duration: 1, ease: "power2.inOut" }, "<0.2");
          from('[data-ai="card"] [data-ai="body"] > *', { opacity: 0, y: 12, stagger: 0.1 }, "<");
          from('[data-motion="ai-step"]', { opacity: 0, scale: 0.85, stagger: 0.08, duration: 0.35 });
          from('[data-motion="ai-link"]', { scaleX: 0, stagger: 0.08, duration: 0.2, ease: "none" }, "<0.1");
        });

        return () => root.querySelectorAll<HTMLElement>("[data-lit]").forEach((element) => delete element.dataset.lit);
      },
    );

    return () => media.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
