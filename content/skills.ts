import { BrainCircuit, Cloud, LayoutTemplate, Network, Server, type LucideIcon } from "lucide-react";

export interface SkillGroup {
  title: string;
  blurb: string;
  icon: LucideIcon;
  /** Each inner list is one node on the category's connection line. */
  nodes: string[][];
  /** Shown as a connected workflow after the nodes. */
  pipeline?: string[];
  featured?: boolean;
  /** Grid span in the bento layout. */
  span: string;
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    blurb: "Fast, accessible interfaces that scale with the team.",
    icon: LayoutTemplate,
    nodes: [
      ["React", "React 19", "Next.js"],
      ["JavaScript", "TypeScript"],
      ["Redux", "Redux Toolkit"],
      ["HTML5", "CSS3", "SCSS"],
      ["Tailwind CSS", "Bootstrap"],
      ["Jest", "Figma"],
    ],
    span: "lg:col-span-2",
  },
  {
    title: "Backend",
    blurb: "APIs and the services behind them.",
    icon: Server,
    nodes: [
      ["Node.js", "Express.js", "Hono"],
      ["REST APIs", "GraphQL"],
      ["MySQL", "MongoDB", "DynamoDB"],
      ["Strapi"],
      ["Swagger", "Postman"],
      ["Microservices fundamentals"],
    ],
    span: "lg:col-span-2",
  },
  {
    title: "Cloud & Infrastructure",
    blurb: "Shipping, running and watching what ships.",
    icon: Cloud,
    nodes: [
      ["AWS Lambda", "API Gateway"],
      ["S3", "EC2"],
      ["CloudFront", "CloudWatch"],
      ["Docker", "Kubernetes", "Argo"],
      ["CI/CD", "GitHub Actions", "GitLab CI"],
      ["GitHub", "GitLab", "CodeCommit"],
    ],
    span: "lg:col-span-2",
  },
  {
    title: "Architecture",
    blurb: "Structures that let teams ship independently.",
    icon: Network,
    nodes: [
      ["Micro-Frontend Architecture"],
      ["Module Federation"],
      ["Serverless Architecture"],
      ["Scalable Application Design"],
      ["Authentication & Authorization"],
      ["Performance Optimization", "Core Web Vitals", "SEO"],
    ],
    span: "lg:col-span-3",
  },
  {
    title: "AI Engineering",
    blurb: "AI in the delivery loop, with verification around it.",
    icon: BrainCircuit,
    nodes: [
      ["LLM Integration"],
      ["Claude Code", "Claude Cowork"],
      ["Augment AI", "Copilot"],
      ["Agentic Software Workflows"],
      ["AI-assisted Development"],
    ],
    pipeline: ["Planning", "Execution", "Validation", "Reporting"],
    featured: true,
    span: "md:col-span-2 lg:col-span-3",
  },
];
