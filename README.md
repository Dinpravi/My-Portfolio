# Cinematic developer portfolio

Next.js (App Router), TypeScript, Tailwind CSS, GSAP ScrollTrigger and Lucide icons.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## Structure

| Folder | Contents |
|---|---|
| `app/` | Layout, page, theme tokens (`globals.css`) |
| `components/sections/` | One component per page section |
| `components/ui/` | Reusable building blocks |
| `components/layout/` | Header and footer |
| `components/motion/` | Scroll animation components |
| `content/` | All copy and data, typed |
| `lib/gsap.ts` | GSAP plugin registration |

## Editing

- Text and links: files in `content/`.
- Images: files in `public/images/`, listed in `content/assets.ts`.

## Before publishing

- Confirm the email and GitHub profile in `content/site.ts`.
