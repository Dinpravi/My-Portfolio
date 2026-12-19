import { CodeXml, Compass, Factory, Layers, Sparkles, type LucideIcon } from "lucide-react";

export interface Stage {
  title: string;
  /** Where or how: employers from the CV, or the kind of work. No invented dates. */
  context: string;
  text: string;
  icon: LucideIcon;
  pipeline?: string[];
  link?: { href: string; label: string };
  current?: boolean;
}

export const stages: Stage[] = [
  {
    title: "Shipping for the web",
    context: "Iopex Technologies · Kanan International",
    text: "Eight years of building products people use: responsive React interfaces at Iopex, then full stack applications on Next.js, Node.js and serverless AWS at Kanan, handling up to 1M API requests a month.",
    icon: CodeXml,
  },
  {
    title: "Enterprise scale",
    context: "Persistent Systems",
    text: "Moved up to platform engineering: a React 19 micro-frontend host for Ashley Furniture's supplier portal, with Module Federation, Hono APIs and Keycloak security shared across every app.",
    icon: Layers,
  },
  {
    title: "AI in the daily workflow",
    context: "Hands-on, every day",
    text: "AI is part of how I write, refactor and ship code. Claude Code, Augment AI, Copilot and Claude Cowork are in my daily toolkit, and Augment AI is part of the supplier portal's stack.",
    icon: Sparkles,
  },
  {
    title: "Building my own agentic system",
    context: "Agentic Software Factory",
    text: "Then I built one myself: a factory that takes a plain-text ticket through planning, safety checks, Claude Code execution, independent validation and a report. Every step is separate and auditable.",
    icon: Factory,
    pipeline: ["Planning", "Safety", "Execution", "Validation", "Reporting"],
    link: { href: "#architecture", label: "See how it works" },
  },
  {
    title: "Agentic engineering",
    context: "Now",
    text: "Bringing those lessons to every project: AI does more of the work, while clear plans, safety rules and real tests decide what ships.",
    icon: Compass,
    current: true,
  },
];
