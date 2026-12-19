import type { ComponentPropsWithoutRef } from "react";

const variants = {
  primary: "bg-linear-to-r from-blue to-violet text-white shadow-lg shadow-violet/25 hover:brightness-110",
  secondary: "border border-line bg-raised/60 text-text hover:border-blue/60",
};

/** Shared button look, for links (ButtonLink) and real <button> elements alike. */
export function buttonClass(variant: keyof typeof variants = "primary", className = "") {
  return `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${variants[variant]} ${className}`;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentPropsWithoutRef<"a"> & { variant?: keyof typeof variants }) {
  return <a className={buttonClass(variant, className)} {...props} />;
}
