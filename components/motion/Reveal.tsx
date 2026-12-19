"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

/** Fades content up as it enters the viewport. Content stays visible without JS. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Skip content already on screen so it never flashes out and back in.
      if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      gsap.from(element, {
        autoAlpha: 0,
        y: 32,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 90%", once: true },
      });
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
