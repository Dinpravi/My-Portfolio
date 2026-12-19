"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems, site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      onKeyDown={(event) => event.key === "Escape" && close()}
      className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" onClick={close} className="font-mono text-sm font-medium">
          <span className="text-gradient">&gt;_</span> {site.name}
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-6 text-sm text-muted">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition-colors hover:text-text">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 rounded-lg p-2 lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-line bg-ink lg:hidden">
        <ul className="mx-auto max-w-6xl px-5 py-3 sm:px-8">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={close} className="block py-2.5 text-muted hover:text-text">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
