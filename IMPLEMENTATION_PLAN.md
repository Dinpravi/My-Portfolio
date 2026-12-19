# Cinematic Developer Portfolio: Implementation Plan

## 1. What I found

| Item | Finding | Effect on the plan |
|---|---|---|
| This folder | Empty, not a git repository | Fresh build here |
| Tools | Node 24, npm 11, git. No ffmpeg, no pnpm | ffmpeg is needed for the scroll video |
| Higgsfield | Connected. Free plan, **0 credits** (one free generation of Higgsfield Isekai, which only swaps people into an existing video, so it cannot create these scenes) | No AI visuals until you add credits |
| `~/Downloads/Dinesh_cv.pdf` | Same file as `resume.pdf` | Source of truth for all content |
| `agentic-software-factory` | Public on GitHub, detailed README | Main AI highlight |
| `software-factory` | GitHub link returns 404 | Not linked |
| `rag-app` | Public. Prototype: PDF chunking, Gemini embeddings, Supabase vector search, answer API | Evidence for the RAG stage |
| `../portfolio` | Earlier Next.js portfolio with a different concept | Left untouched |

## 2. Concept

**"One desk, one journey."** The story opens at a developer's desk, moves into the screen, travels through career, skills, systems and AI work, then returns to the same desk in warmer light.

**Palette**

| Token | Value | Use |
|---|---|---|
| Off-white | `#F4F2ED` | Reading sections |
| Charcoal | `#111214` | Cinematic sections |
| Electric blue | `#2F6BFF` | Accent, data lines, focus states |
| Muted grey | `#8A8D93` | Secondary text on charcoal (darker shade on off-white) |

**Type:** a serif display face (Instrument Serif) for headlines, Geist for body text, Geist Mono for dates and tags.

**Rhythm:** dark hero, light journey, dark skills, light projects, dark architecture and AI, light education, dark finale.

## 3. Scroll storyboard

| # | Section | What happens on scroll | Content |
|---|---|---|---|
| 1 | Hero (pinned, about 250vh) | Camera pushes in, developer turns, three lines reveal, then the screen expands into the next section | Your headline copy and three buttons |
| 2 | Journey | A timeline line draws with scroll; each role unfolds as it reaches it | Company, role, dates, responsibilities, technologies, achievements |
| 3 | Expertise (pinned) | Desk scene stays; four technology groups orbit in one at a time and settle | Frontend, Backend, Cloud and DevOps, AI and tools. No progress bars |
| 4 | Projects | Five cards reveal in turn; the factory card is full width | Each opens `/work/[slug]` |
| 5 | Architecture | An application shell draws connections to remote apps step by step | Auth, routing, discovery, remote loading, plus serverless, API and CI/CD views |
| 6 | AI journey | A vertical signal path lights five stages | Ends on the Agentic Software Factory |
| 7 | Education and certifications | Quiet staggered reveal | Two education entries, five certifications |
| 8 | Contact | Desk returns, camera pulls back, light warms | Headline, subtext, four links |

Project case studies are **pages, not modals**: shareable, searchable and easier to use with a keyboard.

## 4. Content rules

- **Achievements come only from your CV.** Kanan has numbers (30% faster delivery, 40% fewer state bugs, 99.9% uptime, up to 1M monthly requests, 40% faster deployment, 45% faster load, 70% Core Web Vitals improvement, 50+ features, 25% faster releases). Persistent and Iopex have none, so those roles show outcomes in words.
- **Additions from your CV** that your brief left out: Hono, Keycloak and JWT, Module Federation with Webpack/Rsbuild, GraphQL, Strapi, Jest, GitHub Actions and GitLab CI.
- **AI journey labels:** the first three stages are professional experience. "RAG and LLM Applications" and "Agentic Software Engineering" are marked **personal projects**.
- **Architecture diagram** follows your Persistent work: shell, federation registry, Keycloak, Hono APIs, independently deployed remotes.
- **Factory case study** comes from its README: ticket, safety check, plan, Claude Code execution, independent validation, report. It also states the known limitations briefly, which reads as engineering maturity.
- **Projects 3 to 5** have only a few lines in the CV. Their pages will be short unless you send me the problem, your role and one hard decision for each.

## 5. AI-generated assets

| ID | Asset | Type | Used in |
|---|---|---|---|
| A1 | Desk scene, developer in three-quarter rear view, part of the face visible | Still | Hero start, poster, reduced motion |
| A2 | Same scene, developer turned toward camera | Still | Hero end frame |
| A3 | Camera push-in and turn, A1 to A2 | Video | Hero scrub |
| A4 | Portrait (9:16) version, generated from A1 as reference | Still | Mobile |
| A5 | Desk with open space around the developer | Still | Expertise |
| A6 | AI workspace | Still | Factory card and case study |
| A7 | Warm evening version of the desk | Still | Contact |

Transitions, floating chips and diagrams are code, not video. Other project cards get hand-built SVG and CSS visuals, so no client screens are invented.

**Credit cost** (estimates from Higgsfield today with the default models: stills 1 credit each, about 10 including retakes; 5s video 35 at 720p and 80 at 1080p; 8s at 1080p 128). I will show you the exact quote and wait for your approval before each generation.

| Tier | Hero video | Total | With one video retake |
|---|---|---|---|
| Lean | 5s, 720p | about 45 | about 80 |
| **Recommended** | 5s, 1080p | about 90 | about 170 |
| Premium | 8s 1080p desktop, plus 5s mobile clip | about 220 | about 350 |

720p looks soft full-screen on large monitors, so I recommend 1080p.

**With no credits:** I build the whole site with a layered SVG and CSS desk scene. All asset paths sit in one manifest, so generated visuals drop in later without rework. It will look illustrative, not photographic.

**Consistency:** A1 is the anchor for the person, desk and lighting. You approve it first, then A2, A4, A5 and A7 are derived from it. Prompts describe a generic developer and contain no names or project details.

**Draft hero prompts**

- **A1:** "Cinematic wide shot of a modern developer workspace at dusk: large monitor, laptop, coffee mug, soft warm ambient lamp with an electric-blue screen glow, charcoal walls, off-white accents. A developer sits in a chair in three-quarter rear view, part of the face visible, facing the monitor. Realistic lighting, shallow depth of field, empty space on the left for a headline. No readable text, logos or code on screens. 16:9."
- **A2:** "Same room, person, clothing and lighting. The developer has turned the chair slightly toward the camera and looks into it with a relaxed, friendly expression. Camera a little closer. Nothing else changes."
- **A3:** "One continuous shot from the first frame to the last. Slow dolly forward at a constant speed while the developer turns gently toward the camera. No cuts, camera shake, new objects, warping or screen text."

## 6. Technical design

**Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Framer Motion (now published as `motion`), Lenis for smooth scrolling, Lucide icons. Latest stable versions, checked at setup, with the bundled Next.js docs read before writing code. No Three.js.

**Structure**

```text
app/                  home, work/[slug], sitemap, robots, social image
components/sections/  one component per section
components/motion/    pinned scene, frame sequence, reveal
components/diagrams/  architecture and factory diagrams (SVG)
content/              typed data: experience, skills, projects, credentials
lib/                  GSAP setup, reduced-motion and media helpers
public/media/         optimised frames and images
```

**Animation ownership**

- GSAP: pinning, scroll scrubbing, timeline and diagram drawing.
- Framer Motion: hover, filters, menu, enter and exit states.
- The two never animate the same element.

**Scroll video:** the clip is converted to a WebP frame sequence drawn on a canvas, which scrubs smoothly in both directions. Scrubbing an MP4 directly tends to stutter. This needs ffmpeg, either a system install or the project-local `ffmpeg-static` package, checked on this Mac in phase 3.

**Device behaviour**

| Case | Hero |
|---|---|
| Desktop | Pinned frame scrub |
| Tablet | Fewer, smaller frames |
| Mobile | Portrait still with light parallax, no long pinning |
| Reduced motion or data saver | Still image, all text visible, no smooth-scroll hijacking |

**Targets**

- Lighthouse on mobile: Performance 90+, Accessibility 95+, SEO 95+.
- Largest paint under 2.5s; the poster image loads first.
- Hero frames under about 6 MB on desktop, loaded progressively.
- All text is real HTML and visible without JavaScript.
- Skip link, keyboard navigation, visible focus, checked contrast.

## 7. Build phases

| Phase | Work | Done when |
|---|---|---|
| 1 | Scaffold (the space in the folder name may need an explicit package name), design tokens, typed content | Builds cleanly; you have checked the copy |
| 2 | Visual assets (A1 first) | You approve A1, then the set |
| 3 | Hero and journey transition | Scrubs smoothly on desktop; mobile and reduced-motion versions work |
| 4 | Journey and expertise | All CV content present |
| 5 | Projects and case study pages | Five pages, working links |
| 6 | Architecture and AI journey | Diagrams readable on a phone |
| 7 | Education and contact | Links and resume download work |
| 8 | QA: phone, tablet and desktop widths, keyboard, reduced motion, Lighthouse, type check and build | Results reported to you |

Deployment (Vercel suggested) is a separate step that I will only take when you ask.

## 8. Decisions needed

Phase 1 can start as soon as you say go. Each decision only blocks the phase shown.

| # | Decision | My suggestion | Blocks |
|---|---|---|---|
| 1 | Add Higgsfield credits, or start with the illustrated desk? | Recommended tier | Phase 2 |
| 2 | Generic developer, or your likeness from photos you provide? | Generic, unidentifiable | Phase 2 |
| 3 | May I add ffmpeg? | Yes, project-local | Phase 3 |
| 4 | Link the `rag-app` repository? Its README is still the default template | Tidy the README first, then link | Phase 6 |
| 5 | Which public email? | The one on your CV | Phase 7 |
| 6 | Your CV shows your phone number. Publish as is, or supply a copy without it? | A copy without it | Phase 7 |
| 7 | Is `github.com/Dinpravi` the profile to link? I took it from your local repositories | Yes, if it is yours | Phase 7 |

One thing to check before publishing: the factory's `package.json` calls it a "capability test". If it was written for an employer or assessment, make sure you are free to showcase it.
