# Dinesh Ramesh — Developer Portfolio

Personal portfolio of Dinesh Ramesh, a Full Stack Developer (MERN + AWS) based in Chennai with 8+ years of experience building React, Next.js and serverless AWS applications, now engineering with AI.

It is a single-page site with scroll-driven animations, written in Next.js, TypeScript, Tailwind CSS and GSAP.

## Sections

- **Hero**: introduction and links
- **Journey**: career timeline
- **Skills**: frontend, backend, cloud and tooling
- **Projects**: Agentic Software Factory, React Micro-Frontend Platform, Study Abroad Platform, Admin Portal, and Course Material and Learning Platform, each with a details dialog and an architecture diagram
- **Architecture**: how I design systems, with interactive diagrams
- **AI**: how I work with AI in software engineering
- **Education**: credentials and certifications
- **Contact**: email, LinkedIn and GitHub

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | GSAP with ScrollTrigger |
| Icons | Lucide |
| Linting | ESLint |

## Run it locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run lint                 # check the code
npm run build && npm start   # production build
```

## Project structure

| Folder | Contents |
|---|---|
| `app/` | Layout, page, theme tokens (`globals.css`) |
| `components/sections/` | One component per page section |
| `components/ui/` | Reusable building blocks |
| `components/layout/` | Header and footer |
| `components/motion/` | Scroll animation components |
| `components/diagrams/` | Project architecture diagrams |
| `content/` | All copy and data, typed |
| `lib/gsap.ts` | GSAP plugin registration |
| `public/images/` | Images |

## Editing content

All text lives in `content/`, so most changes need no component edits:

- Name, role, contact links: `content/site.ts`
- Career timeline: `content/experience.ts`
- Skills: `content/skills.ts`
- Projects: `content/projects.ts`
- Images: add the file to `public/images/` and list it in `content/assets.ts`

## Deploy

The site deploys to [Vercel](https://vercel.com) with no extra configuration: import this repository in Vercel and keep the default Next.js settings. Each push to `main` then publishes a new version.

## Contact

- LinkedIn: [dinesh-webdeveloper](https://www.linkedin.com/in/dinesh-webdeveloper)
- GitHub: [Dinpravi](https://github.com/Dinpravi)
