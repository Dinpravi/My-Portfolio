export type ProjectVisual = "workflow" | "microfrontends" | "platform" | "admin" | "learning";

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  /** Longer description, shown in the details dialog. */
  overview: string;
  /** The first three appear on the card; all appear in the details dialog. */
  contributions: string[];
  stack: string[];
  visual: ProjectVisual;
  featured?: boolean;
  repo?: string;
}

export const projects: Project[] = [
  {
    slug: "agentic-software-factory",
    title: "Agentic Software Factory",
    category: "Personal project · AI engineering",
    summary:
      "An AI-powered software development workflow that turns plain-text tickets into planned, implemented, validated and reported changes.",
    overview:
      "A ticket enters as plain text. The factory checks it for safety, turns it into a structured implementation plan, and has Claude Code implement that plan inside an isolated workspace. It then validates the changes independently, runs approved tests, and writes a report on what was produced, how it was checked and what remains open.",
    contributions: [
      "Ticket planning that turns requirements into a validated implementation plan, with acceptance criteria copied, never invented.",
      "Execution through Claude Code in an isolated workspace, reconciled against the changes the factory observes itself.",
      "Independent validation that runs screened tests under Node's permission model.",
      "A safety engine that marks each ticket and plan as allowed, needing review, or blocked.",
      "Markdown and JSON reports covering what was produced, how it was checked, what is open, time and cost.",
    ],
    stack: ["TypeScript", "Node.js", "Claude Code", "Modular architecture"],
    visual: "workflow",
    featured: true,
    repo: "https://github.com/Dinpravi/agentic-software-factory",
  },
  {
    slug: "micro-frontend-platform",
    title: "React Micro-Frontend Platform",
    category: "Ashley Furniture · Supply chain & order management",
    summary:
      "The React 19 micro-frontend platform behind Ashley Furniture's supplier portal for purchase orders, shipments, invoices and freight.",
    overview:
      "A React 19 host application that acts as the shell for an enterprise platform. Business applications and widgets are built and deployed independently, discovered at runtime through feature metadata and federation registries, and loaded into the shell without rebuilding it. It powers an enterprise supply-chain collaboration portal where Ashley Furniture and its suppliers manage purchase orders, Advance Shipping Notices, shipment tracking, invoices, packing lists, containers and freight, with role-based access.",
    contributions: [
      "Application shell for navigation, routing, authentication, authorization, theming and observability.",
      "Remote application orchestration with Module Federation, using runtime feature discovery so the host never needs a rebuild.",
      "Keycloak authentication and JWT validation, with shared principal and authorization contexts for host and remotes.",
      "REST APIs with Node.js and Hono for feature discovery, federation metadata, manifests, health checks, consent and log forwarding.",
      "Ashley Furniture's supplier portal, with role-based access to purchase orders, Advance Shipping Notices, shipments, invoices, packing lists, containers and freight.",
    ],
    stack: ["React 19", "TypeScript", "Webpack", "Rsbuild", "Module Federation", "Node.js", "Hono", "Keycloak", "Jest", "GitHub Actions", "Augment AI"],
    visual: "microfrontends",
  },
  {
    slug: "study-abroad-platform",
    title: "Study Abroad Platform",
    category: "Kanan.co · Education",
    summary: "The Kanan.co study abroad website: a full-stack platform helping students explore international education and apply to universities abroad.",
    overview:
      "A platform that helps students explore international education and apply to foreign universities. I built its Next.js and Redux front end and the APIs behind it, with Node.js, GraphQL, AWS Lambda, DynamoDB and Strapi.",
    contributions: [
      "Developed the front end: intuitive navigation, application flows and personalised content components.",
      "APIs and scalable application workflows behind the student journey, with Node.js, GraphQL, AWS Lambda and DynamoDB.",
      "Reusable UI architecture in Next.js, Redux and Tailwind CSS.",
      "Deployed on AWS, with analytics tools integrated for tracking.",
    ],
    stack: ["Next.js", "Redux", "Tailwind CSS", "Node.js", "GraphQL", "AWS Lambda", "DynamoDB", "EC2", "Strapi"],
    visual: "platform",
  },
  {
    slug: "admin-portal",
    title: "Admin Portal",
    category: "Kanan.co · Education operations",
    summary:
      "A comprehensive admin dashboard that brings student data, counselor activities, lead tracking and institutional details into one unified system.",
    overview:
      "The internal system behind Kanan.co's education services. Staff manage students, counselors, leads and institutions in one place, through CRUD features on a React and Redux front end with a serverless AWS back end.",
    contributions: [
      "One unified dashboard for student data, counselor activities, lead tracking and institutional details.",
      "CRUD features built with React and Redux on the front end.",
      "A serverless back end on AWS Lambda and DynamoDB, with S3 and CloudFront.",
      "Source managed in AWS CodeCommit.",
    ],
    stack: ["React", "Redux", "Node.js", "AWS Lambda", "DynamoDB", "S3", "CodeCommit", "CloudFront"],
    visual: "admin",
  },
  {
    slug: "learning-platform",
    title: "Course Material and Learning Platform",
    category: "Kanan.co · E-learning",
    summary: "A student-facing portal for course content, videos, live classes and test engines.",
    overview:
      "The portal students use to learn: course material, recorded videos, live classes and test engines in one place. It is integrated with the Admin Portal's back end, which handles content management and performance tracking.",
    contributions: [
      "A student portal for course content, videos, live classes and test engines.",
      "Integrated with the admin back end for content management and performance tracking.",
      "Built with React and Redux on a serverless AWS back end: Lambda, DynamoDB, S3 and CloudFront.",
    ],
    stack: ["React", "Redux", "Node.js", "AWS Lambda", "DynamoDB", "S3", "CloudFront", "GitLab"],
    visual: "learning",
  },
];

