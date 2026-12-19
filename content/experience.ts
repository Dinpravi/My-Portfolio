export interface Role {
  title: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics?: { value: string; label: string }[];
}

/** Oldest first: the order the timeline is shown in. */
export const roles: Role[] = [
  {
    title: "Software Developer",
    company: "Iopex Technologies",
    period: "Aug 2018 — Jan 2021",
    summary: "Built responsive, accessible interfaces for dashboards and portals.",
    highlights: [
      "Developed webpages with HTML5, CSS3, JavaScript and Bootstrap.",
      "Created React components for internal dashboards and client-facing portals.",
      "Ensured cross-browser compatibility and mobile responsiveness.",
      "Took part in Agile sprints and provided UI estimates for stories and tasks.",
    ],
    stack: ["JavaScript", "React", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Full Stack Developer",
    company: "Kanan International",
    period: "Jan 2021 — Nov 2025",
    summary: "Shipped full stack products on React, Next.js and serverless AWS.",
    highlights: [
      "Developed and maintained 4+ full stack applications with React, Next.js, Node.js and DynamoDB, using reusable components and modular architecture.",
      "Implemented global and feature-specific state with Redux Toolkit, cutting state-related bugs by 40%.",
      "Built 3+ serverless APIs on AWS Lambda and API Gateway, handling up to 1M monthly requests with optimised cold-start latency.",
      "Migrated a legacy front end to Next.js and Tailwind CSS, with a 70% improvement in Core Web Vitals SEO metrics.",
      "Automated delivery with GitHub Actions and GitLab CI pipelines.",
      "Delivered 50+ features in cross-functional Agile teams, speeding up release cycles by 25%.",
    ],
    stack: ["React", "Next.js", "Redux Toolkit", "Node.js", "AWS Lambda", "API Gateway", "DynamoDB", "Tailwind CSS"],
    metrics: [
      { value: "45%", label: "faster page load" },
      { value: "99.9%", label: "API uptime" },
      { value: "40%", label: "less deployment time" },
      { value: "30%", label: "less delivery time" },
    ],
  },
  {
    title: "Senior Full Stack Engineer",
    company: "Persistent Systems",
    period: "Nov 2025 — Present",
    summary: "Building an enterprise React 19 micro-frontend host platform.",
    highlights: [
      "Built the host with Webpack/Rsbuild Module Federation to load independently deployed applications.",
      "Designed an application shell for navigation, routing, authentication, authorization, theming, observability and remote module orchestration.",
      "Implemented runtime feature discovery through feature metadata and federation registries, so business apps and widgets load without rebuilding the host.",
      "Built REST APIs with Node.js and Hono for discovery, manifests, health checks, consent and log forwarding.",
      "Integrated Keycloak authentication and JWT validation shared by the host and remote micro-frontends.",
    ],
    stack: ["React 19", "TypeScript", "Module Federation", "Webpack", "Rsbuild", "Node.js", "Hono", "Keycloak", "JWT"],
  },
];
