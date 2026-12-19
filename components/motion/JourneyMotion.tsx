"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** The line tip and each role's dot share this viewport position, so they stay in step. */
const MARKER = "70%";

/** Counts a metric such as "99.9%" up from zero, keeping its decimals and suffix. */
function countUp(element: HTMLElement) {
  const text = element.textContent ?? "";
  const match = text.match(/^([\d.]+)(.*)$/);
  if (!match) return null;

  const [, number, suffix] = match;
  const decimals = number.split(".")[1]?.length ?? 0;
  const counter = { value: 0 };
  const restore = () => {
    element.textContent = text;
  };

  // The text is only touched once the tween starts, while its tile is still fading in.
  const tween = gsap.to(counter, {
    value: Number(number),
    duration: 1.2,
    ease: "power2.out",
    onStart: () => {
      element.textContent = `${(0).toFixed(decimals)}${suffix}`;
    },
    onUpdate: () => {
      element.textContent = `${counter.value.toFixed(decimals)}${suffix}`;
    },
    onComplete: restore,
  });

  return { tween, restore };
}

/**
 * Scroll animation for the career timeline. Targets elements marked with data-journey="…".
 * The markup is already in its final state, so it reads correctly without JS or with reduced motion.
 */
export function JourneyMotion({ children }: { children: ReactNode }) {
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

        const restores: (() => void)[] = [];

        // The line draws as the page scrolls, with a light riding its tip.
        const bar = root.querySelector<HTMLElement>('[data-journey="progress"]')!;
        const tip = root.querySelector('[data-journey="tip"]');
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
          .fromTo(bar, { scaleY: 0 }, { scaleY: 1 }, 0)
          .fromTo(tip, { y: 0 }, { y: () => bar.offsetHeight }, 0);

        root.querySelectorAll<HTMLElement>('[data-journey="role"]').forEach((role) => {
          const dot = role.querySelector<HTMLElement>('[data-journey="dot"]')!;
          const period = role.querySelector('[data-journey="period"]');
          const card = role.querySelector('[data-journey="card"]')!;
          // Roles alternate sides on wide screens, so each half slides in from its own edge.
          const side = role.dataset.side === "left" ? -1 : 1;
          const light = (lit: boolean) => {
            dot.dataset.lit = String(lit);
            role.dataset.lit = String(lit);
          };

          // Dot and card light when the line tip reaches them, and dim again on the way back up.
          ScrollTrigger.create({
            trigger: dot,
            start: `top ${MARKER}`,
            onRefresh: (self) => light(self.scroll() >= self.start),
            onEnter: () => light(true),
            onLeaveBack: () => light(false),
          });

          // Content already on screen (reload or jump) is left alone.
          const onScreen = (element: Element) => element.getBoundingClientRect().top < window.innerHeight * 0.85;
          // Rows low in a tall card get their own trigger, so they animate where they can be seen.
          const revealOnce = (trigger: Element) =>
            gsap.timeline({
              defaults: { duration: 0.7, ease: "power3.out" },
              scrollTrigger: { trigger, start: "top 85%", once: true },
            });

          if (!onScreen(role)) {
            revealOnce(role)
              .from(period, { opacity: 0, x: wide ? -24 * side : 0, y: wide ? 0 : 12 })
              .from(card, { opacity: 0, y: 40, x: wide ? 24 * side : 0, duration: 0.8 }, "<0.1")
              // Company, role, duration and summary, one after another.
              .from(card.querySelectorAll('[data-journey="head"] > *'), { opacity: 0, y: 16, stagger: 0.1 }, "<0.15");
          }

          const highlights = card.querySelector('[data-journey="highlights"]')!;
          if (!onScreen(highlights)) {
            revealOnce(highlights).from(highlights.querySelectorAll("h4, li"), { opacity: 0, y: 14, stagger: 0.09 });
          }

          // Only some roles have metrics.
          const metrics = card.querySelectorAll('[data-journey="metric"]');
          if (metrics.length && !onScreen(metrics[0])) {
            const timeline = revealOnce(metrics[0]).from(metrics, { opacity: 0, y: 14, stagger: 0.08 });
            card.querySelectorAll<HTMLElement>('[data-journey="value"]').forEach((value, index) => {
              const counting = countUp(value);
              if (!counting) return;
              timeline.add(counting.tween, index * 0.08);
              restores.push(counting.restore);
            });
          }

          const stack = card.querySelector('[data-journey="stack"]')!;
          if (!onScreen(stack)) {
            revealOnce(stack).from(stack.querySelectorAll("h4, li"), {
              opacity: 0,
              scale: 0.85,
              stagger: 0.04,
              duration: 0.4,
            });
          }
        });

        return () => {
          restores.forEach((restore) => restore());
          root.querySelectorAll<HTMLElement>("[data-lit]").forEach((element) => delete element.dataset.lit);
        };
      },
    );

    return () => media.revert();
  }, []);

  return (
    <div ref={ref} className="relative">
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-line lg:left-1/2 lg:-ml-px" />
      {/* The glow sits on an unscaled wrapper so it does not stretch with the line. */}
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-1 w-[3px] drop-shadow-[0_0_6px_var(--color-violet)] lg:left-1/2 lg:-ml-0.5"
      >
        <span
          data-journey="progress"
          className="absolute inset-0 origin-top rounded-full bg-linear-to-b from-blue to-violet"
        />
        <span
          data-journey="tip"
          className="absolute -top-1 -left-[2.5px] size-2 rounded-full bg-white opacity-0 shadow-[0_0_12px_4px_var(--color-blue)]"
        />
      </span>
      {children}
    </div>
  );
}
