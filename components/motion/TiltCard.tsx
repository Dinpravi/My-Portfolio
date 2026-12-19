"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Tilts toward the pointer and exposes its position as --mx / --my for a spotlight.
 * Only on devices with a precise pointer, and never with reduced motion.
 */
export function TiltCard({ children, className = "", max = 5 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const media = gsap.matchMedia();
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(element, { transformPerspective: 1200 });
      const rotateX = gsap.quickTo(element, "rotationX", { duration: 0.6, ease: "power3.out" });
      const rotateY = gsap.quickTo(element, "rotationY", { duration: 0.6, ease: "power3.out" });

      const move = (event: PointerEvent) => {
        const box = element.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        rotateY((x - 0.5) * max * 2);
        rotateX((0.5 - y) * max * 2);
        element.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        element.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      };
      const leave = () => {
        rotateX(0);
        rotateY(0);
      };

      element.addEventListener("pointermove", move);
      element.addEventListener("pointerleave", leave);
      return () => {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerleave", leave);
      };
    });

    return () => media.revert();
  }, [max]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
