"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Scroll animation for the skills grid. Each card rises in, then a signal runs down its
 * connection line, lighting one node after another. Targets elements marked with data-skills="…".
 * The markup is already in its final state, so it reads correctly without JS or with reduced motion.
 */
export function SkillsMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const media = gsap.matchMedia();

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        wide: "(min-width: 48rem)",
      },
      (context) => {
        const { motion, wide } = context.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;

        let previousTop = Number.NaN;
        let column = 0;

        gsap.utils.toArray<HTMLElement>('[data-skills="card"]', root).forEach((card) => {
          // Cards that share a row start a beat apart, so the row cascades left to right.
          const top = Math.round(card.getBoundingClientRect().top);
          column = top === previousTop ? column + 1 : 0;
          previousTop = top;
          if (card.getBoundingClientRect().top < window.innerHeight * 0.85) return;

          const timeline = gsap.timeline({
            delay: wide ? column * 0.15 : 0,
            defaults: { duration: 0.6, ease: "power3.out" },
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });
          // GSAP warns about empty targets, and only some cards have a pipeline.
          const from = (targets: Element[] | NodeListOf<Element>, vars: gsap.TweenVars, position?: gsap.Position) => {
            if (targets.length) timeline.from(targets, vars, position);
          };
          const q = (selector: string, scope: Element = card) => scope.querySelectorAll(selector);

          timeline.from(card, { opacity: 0, y: 48, scale: 0.97, duration: 0.9 });
          from(q('[data-skills="edge"]'), { scaleX: 0, duration: 1, ease: "power2.inOut" }, "<0.2");
          from(q('[data-skills="hub"]'), { opacity: 0, scale: 0.5, rotate: -20, ease: "back.out(2)" }, "<");
          from(q('[data-skills="text"] > *'), { opacity: 0, y: 14, stagger: 0.08 }, "<0.1");

          // The signal: line → node lights → branch → chips → line on to the next node.
          q('[data-skills="node"]').forEach((node) => {
            from(q('[data-skills="segment"]', node), { scaleY: 0, duration: 0.18, ease: "none" }, ">-0.2");
            from(q('[data-skills="dot"]', node), { scale: 0, duration: 0.25, ease: "back.out(3)" }, ">-0.05");
            from(q('[data-skills="branch"]', node), { scaleX: 0, duration: 0.15, ease: "none" }, "<");
            from(q("li", node), { opacity: 0, x: -8, stagger: 0.05, duration: 0.35 }, "<0.05");
            from(q('[data-skills="tail"]', node), { scaleY: 0, duration: 0.22, ease: "none" }, "<0.1");
          });

          from(q('[data-motion="skills-step"]'), { opacity: 0, scale: 0.85, stagger: 0.1, duration: 0.35 });
          from(q('[data-motion="skills-link"]'), { scaleX: 0, stagger: 0.1, duration: 0.25, ease: "none" }, "<0.1");
        });
      },
    );

    return () => media.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
