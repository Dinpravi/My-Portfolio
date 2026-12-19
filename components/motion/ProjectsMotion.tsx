"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Scroll animation for the projects grid: cards rise in, then their diagrams build.
 * The markup is already in its final state, so it reads correctly without JS or with reduced motion.
 */
export function ProjectsMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const media = gsap.matchMedia();

    media.add(
      { motion: "(prefers-reduced-motion: no-preference)" },
      (context) => {
        const { motion } = context.conditions as { motion: boolean };
        if (!motion) return;

        const cards = gsap.utils.toArray<HTMLElement>('[data-projects="card"]', root);

        cards.forEach((card) => {
          if (card.getBoundingClientRect().top < window.innerHeight * 0.85) return;

          const timeline = gsap.timeline({
            defaults: { duration: 0.6, ease: "power3.out" },
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });
          // GSAP warns about empty targets, and each card has a different diagram.
          const add = (selector: string, vars: gsap.TweenVars, position: gsap.Position) => {
            const targets = card.querySelectorAll(selector);
            if (targets.length) timeline.from(targets, vars, position);
          };

          timeline.from(card, {
            opacity: 0,
            y: 60,
            rotationX: 6,
            transformPerspective: 1200,
            transformOrigin: "50% 100%",
            duration: 1,
          });
          add('[data-projects="reveal"]', { opacity: 0, y: 16, stagger: 0.07 }, "<0.25");
          add('[data-flow="step"]', { opacity: 0, y: 16, scale: 0.9, stagger: 0.12 }, "<");
          add('[data-flow="line"]', { scaleX: 0, duration: 1.2, ease: "power2.inOut" }, "<0.1");
          add('[data-mfe="module"]', { opacity: 0, scale: 0.85, stagger: 0.15, ease: "back.out(1.7)" }, "<");
          add('[data-platform="item"]', { opacity: 0, y: 12, stagger: 0.08 }, "<");
          add('[data-platform="progress"]', { scaleX: 0, duration: 1, ease: "power2.out" }, "<0.3");
        });

        // A light travels Plan → Execute → Validate → Report, lighting each step. Runs only while on screen.
        const cleanups: (() => void)[] = [];
        root.querySelectorAll<HTMLElement>('[data-flow="root"]').forEach((flow) => {
          const steps = flow.querySelectorAll<HTMLElement>('[data-flow="step"]');
          const mover = flow.querySelector('[data-flow="mover"]');
          const dot = flow.querySelector('[data-flow="dot"]');
          const activate = (active: number) =>
            steps.forEach((step, index) => (step.dataset.active = String(index === active)));

          const loop = gsap.timeline({ repeat: -1, paused: true });
          loop.set(mover, { xPercent: 0 }).to({}, { duration: 1.4 }).set(dot, { opacity: 1 });
          steps.forEach((_, index) => {
            if (index) loop.to(mover, { xPercent: (index * 100) / (steps.length - 1), duration: 0.9, ease: "power1.inOut" });
            loop.call(activate, [index]).to({}, { duration: 0.6 });
          });
          loop.to(dot, { opacity: 0, duration: 0.3 }).call(activate, [-1]);

          const trigger = ScrollTrigger.create({
            trigger: flow,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
          });
          cleanups.push(() => {
            trigger.kill();
            loop.kill();
            steps.forEach((step) => delete step.dataset.active);
          });
        });

        return () => cleanups.forEach((cleanup) => cleanup());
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
