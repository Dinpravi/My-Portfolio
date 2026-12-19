import type { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-line bg-raised/50 p-6 transition-colors duration-300 hover:border-violet/50 ${className}`}
    >
      {children}
    </div>
  );
}
