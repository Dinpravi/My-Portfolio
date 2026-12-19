import {
  AppWindow,
  BadgeCheck,
  Blocks,
  Boxes,
  ChartColumn,
  KeyRound,
  ListChecks,
  OctagonPause,
  PanelsTopLeft,
  Route,
  Server,
  ShieldCheck,
  SquareTerminal,
  Ticket,
  User,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface DiagramNode {
  id: string;
  title: string;
  /** Short label under the title: role or technology. */
  kind: string;
  description: string;
  icon: LucideIcon;
  /** Grid placement: mobile first, then lg: for the desktop layout. */
  place: string;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label: string;
}

export interface Diagram {
  eyebrow: string;
  title: string;
  summary: string;
  grid: string;
  /** Extra classes for every node, e.g. to stack icon and text in narrow columns. */
  nodeClass?: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

/** Sources: CV (Persistent Systems role) and the agentic-software-factory README. */
export const diagrams = {
  microFrontends: {
    eyebrow: "Enterprise platform",
    title: "React Micro-Frontend Platform",
    summary: "How a React 19 host loads independently deployed applications at runtime.",
    grid: "mx-auto grid max-w-2xl grid-cols-2 gap-x-3 gap-y-10 xl:max-w-none xl:grid-cols-5 xl:grid-rows-3 xl:gap-x-10 xl:gap-y-8",
    nodes: [
      {
        id: "user",
        title: "User",
        kind: "Browser",
        description: "Opens the platform. Everything they see is served through the host application.",
        icon: User,
        place: "col-span-2 row-start-1 xl:col-span-1 xl:col-start-1 xl:row-start-2",
      },
      {
        id: "host",
        title: "React 19 Host Application",
        kind: "Host",
        description:
          "The single entry point. Business applications and widgets load into it at runtime, so adding them never requires rebuilding the host.",
        icon: AppWindow,
        place: "col-span-2 row-start-2 xl:col-span-1 xl:col-start-2 xl:row-start-2",
      },
      {
        id: "shell",
        title: "App Shell",
        kind: "Routing · Auth · Theming · Observability",
        description:
          "Centralised navigation, routing, authentication, authorization, theming and observability, plus orchestration of the remote modules.",
        icon: PanelsTopLeft,
        place: "col-span-2 row-start-3 xl:col-span-1 xl:col-start-3 xl:row-start-2",
      },
      {
        id: "auth",
        title: "Keycloak / JWT",
        kind: "Identity",
        description:
          "Keycloak handles sign-in. JWTs are validated, and the resulting principal and authorization contexts are shared with the host and every remote.",
        icon: KeyRound,
        place: "col-start-1 row-start-4 xl:col-start-3 xl:row-start-1",
      },
      {
        id: "apis",
        title: "Backend APIs",
        kind: "Node.js + Hono",
        description:
          "REST APIs for feature discovery, federation metadata, application manifests, health checks, user consent and observability log forwarding.",
        icon: Server,
        place: "col-start-2 row-start-4 xl:col-start-3 xl:row-start-3",
      },
      {
        id: "federation",
        title: "Module Federation",
        kind: "Webpack / Rsbuild",
        description:
          "Loads remote modules at runtime. Federation registries and feature metadata tell the shell which features exist and where to load them from.",
        icon: Boxes,
        place: "col-span-2 row-start-5 xl:col-span-1 xl:col-start-4 xl:row-start-2",
      },
      {
        id: "remotes",
        title: "Remote Applications",
        kind: "Deployed independently",
        description:
          "Business applications and widgets, built and deployed on their own, loaded into the shell at runtime and consuming its shared auth context.",
        icon: Blocks,
        place: "col-span-2 row-start-6 xl:col-span-1 xl:col-start-5 xl:row-start-2",
      },
    ],
    edges: [
      { from: "user", to: "host", label: "Opens the platform" },
      { from: "host", to: "shell", label: "Mounts the shell" },
      { from: "shell", to: "auth", label: "Sign-in and JWT validation" },
      { from: "shell", to: "apis", label: "Discovery, manifests, health, logs" },
      { from: "shell", to: "federation", label: "Requests remote modules" },
      { from: "apis", to: "federation", label: "Federation metadata" },
      { from: "federation", to: "remotes", label: "Loads at runtime" },
    ],
  },
  softwareFactory: {
    eyebrow: "Personal project · AI engineering",
    title: "Agentic Software Factory",
    summary: "How a plain-text ticket becomes a validated, reported change.",
    grid: "mx-auto grid max-w-2xl grid-cols-[1.3fr_1fr] lg:max-w-none gap-x-6 gap-y-8 lg:grid-cols-6 lg:gap-x-8 lg:gap-y-12",
    nodeClass: "lg:flex-col lg:items-start",
    nodes: [
      {
        id: "ticket",
        title: "Ticket",
        kind: "Developer submits",
        description:
          "A developer adds a plain-text ticket. It is parsed into requirements and acceptance criteria, which are copied, never invented.",
        icon: Ticket,
        place: "col-start-1 row-start-1 lg:col-start-1 lg:row-start-1",
      },
      {
        id: "planner",
        title: "Planner",
        kind: "Rule-based · Claude optional",
        description:
          "Turns the ticket into a structured implementation plan, which is validated before use. Rule-based by default; Claude can plan instead when asked.",
        icon: ListChecks,
        place: "col-start-1 row-start-2 lg:col-start-2 lg:row-start-1",
      },
      {
        id: "safety",
        title: "Safety Engine",
        kind: "Deny by default",
        description:
          "Reviews the ticket and the plan and marks them allowed, requires review, or blocked. Only allowed work goes on to execution.",
        icon: ShieldCheck,
        place: "col-start-1 row-start-3 lg:col-start-3 lg:row-start-1",
      },
      {
        id: "execution",
        title: "Execution Engine",
        kind: "Claude Code",
        description:
          "Checks the workspace (isolation, symlinks, credentials, fingerprints), then runs Claude Code with file tools only. Its report is reconciled with the changes the factory observes itself.",
        icon: SquareTerminal,
        place: "col-start-1 row-start-4 lg:col-start-4 lg:row-start-1",
      },
      {
        id: "validation",
        title: "Validation Engine",
        kind: "Independent",
        description:
          "Checks integrity and syntax and runs screened tests under Node's permission model. Criteria pass only through declared tests that actually ran.",
        icon: BadgeCheck,
        place: "col-start-1 row-start-5 lg:col-start-5 lg:row-start-1",
      },
      {
        id: "reporting",
        title: "Reporting Engine",
        kind: "Markdown + JSON",
        description:
          "Applies status rules and reports what was produced, how it was checked, open issues, duration and cost.",
        icon: ChartColumn,
        place: "col-start-1 row-start-6 lg:col-start-6 lg:row-start-1",
      },
      {
        id: "held",
        title: "Held",
        kind: "Requires review / blocked",
        description: "Work the Safety Engine does not allow stops here instead of being executed.",
        icon: OctagonPause,
        place: "col-start-2 row-start-3 lg:col-start-3 lg:row-start-2",
      },
    ],
    edges: [
      { from: "ticket", to: "planner", label: "Requirements and criteria" },
      { from: "planner", to: "safety", label: "Validated plan" },
      { from: "safety", to: "execution", label: "Allowed" },
      { from: "safety", to: "held", label: "Requires review or blocked" },
      { from: "execution", to: "validation", label: "Changes and execution record" },
      { from: "validation", to: "reporting", label: "Validation results" },
    ],
  },
} satisfies Record<string, Diagram>;

export type DiagramId = keyof typeof diagrams;

export const principles: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Independent delivery", text: "Remote apps deploy on their own schedule and load at runtime.", icon: Boxes },
  { title: "Security at the boundary", text: "One identity, validated tokens and shared authorization context.", icon: ShieldCheck },
  { title: "Serverless APIs", text: "API Gateway and Lambda over DynamoDB, tuned for cold starts.", icon: Route },
  { title: "Automated pipelines", text: "CI/CD with GitHub Actions and GitLab CI from commit to release.", icon: Workflow },
];
