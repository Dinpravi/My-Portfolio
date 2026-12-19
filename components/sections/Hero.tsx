import { ArrowDown, ArrowRight, Boxes, Cloud, LayoutTemplate, MapPin, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { HeroMotion } from "@/components/motion/HeroMotion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { assets } from "@/content/assets";
import { site } from "@/content/site";

const facts = [
  { value: "8+", label: "years building for the web" },
  { value: "50+", label: "features shipped to production" },
  { value: "Up to 1M", label: "monthly API requests served" },
];

const headline = ["From interface", "to infrastructure."];

/**
 * Chips orbit the person: left of the face, right of the face, and by the shoulder.
 * Positions are percentages of the photo; right-[…] anchors a chip by its right edge.
 */
const chips: { label: string; icon: LucideIcon; position: string; delay: string }[] = [
  { label: "Next.js", icon: LayoutTemplate, position: "right-[30%] top-[17%]", delay: "0s" },
  { label: "AWS Lambda", icon: Cloud, position: "left-[88%] top-[19%]", delay: "-2.5s" },
  { label: "Module Federation", icon: Boxes, position: "right-[2%] top-[55%]", delay: "-4.5s" },
];

const rise = (seconds: number) => ({ animationDelay: `${seconds}s` });

export function Hero() {
  return (
    <HeroMotion>
      <div className="relative cine:flex cine:min-h-svh cine:items-end">
        {/* Photo: top of the screen on small devices, full bleed on desktop */}
        <div className="relative h-[58svh] min-h-80 overflow-hidden [container-type:size] cine:absolute cine:inset-0 cine:h-auto">
          {/*
            The stage keeps the photo's 1672×941 ratio while covering the frame, so chips
            stay attached to the scene. It is positioned to keep the face (72% across) in view.
          */}
          <div className="absolute top-[min(0px,calc((100cqh-var(--h))*0.3))] left-[max(calc(100cqw-var(--w)),min(0px,calc(50cqw-var(--w)*0.72)))] h-(--h) w-(--w) [--h:calc(var(--w)*941/1672)] [--w:max(100cqw,177.68cqh)]">
            <div data-hero="camera" className="size-full origin-[72%_35%]">
              <div className="relative size-full origin-[72%_35%] motion-safe:animate-camera">
                <Image
                  src={assets.hero.src}
                  alt={assets.hero.alt}
                  fill
                  preload
                  fetchPriority="high"
                  quality={90}
                  sizes="(min-width: 1024px) max(100vw, 178vh), max(100vw, 103vh)"
                  className="object-cover"
                />
                <ul data-hero="chips" aria-hidden="true" className="pointer-events-none absolute inset-0 hidden cine:block">
                  {chips.map(({ label, icon: Icon, position, delay }) => (
                    <li key={label} className={`absolute motion-safe:animate-fade ${position}`} style={rise(1.4)}>
                      <span
                        className="flex items-center gap-2 rounded-full border border-white/15 bg-ink/55 px-3.5 py-2 font-mono text-xs whitespace-nowrap text-text shadow-lg shadow-black/40 backdrop-blur-md motion-safe:animate-float"
                        style={{ animationDelay: delay }}
                      >
                        <Icon className="size-3.5 text-violet" />
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Cinematic grade */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/10 via-45% to-transparent cine:via-ink/35" />
            <div className="absolute inset-0 hidden bg-linear-to-r from-ink/90 via-ink/45 via-35% to-transparent to-65% cine:block" />
            <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-ink/80 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_40%,transparent_45%,rgb(7_7_15/0.55))]" />
            <div className="absolute inset-0 bg-linear-to-tr from-blue/15 via-transparent to-violet/10 mix-blend-soft-light" />
          </div>
        </div>

        <div data-hero="content" className="relative z-10 -mt-24 w-full pb-12 cine:mt-0 cine:pt-24 cine:pb-10">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-xl [text-shadow:0_2px_18px_rgb(7_7_15/0.9)]">
              <p className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-text/80 uppercase motion-safe:animate-rise" style={rise(0.15)}>
                <MapPin className="size-4 shrink-0 text-violet" aria-hidden="true" />
                {site.role} · {site.location}
              </p>
              <h1 id="hero-title" className="mt-4 text-4xl leading-[1.08] font-semibold tracking-tight sm:text-6xl cine:text-[clamp(2.5rem,min(4.6vw,7.4vh),4rem)]">
                {headline.map((line, index) => (
                  <span key={line} className="block overflow-hidden pb-1">
                    <span className="block motion-safe:animate-line" style={rise(0.3 + index * 0.12)}>
                      {line}
                    </span>
                  </span>
                ))}
                <span className="block overflow-hidden pb-2">
                  <span className="text-gradient block [text-shadow:none] motion-safe:animate-line" style={rise(0.54)}>
                    Now with AI.
                  </span>
                </span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-text/85 sm:text-lg motion-safe:animate-rise" style={rise(0.8)}>
                I&apos;m {site.name}, a MERN + AWS developer working across startups and enterprises. I build
                React and Next.js platforms, serverless APIs on AWS, and agentic tooling that checks its own work.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row motion-safe:animate-rise" style={rise(0.95)}>
              <ButtonLink href="#projects">
                View projects <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#journey" variant="secondary" className="backdrop-blur-md">
                My journey <ArrowDown className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" className="backdrop-blur-md">
                Get in touch
              </ButtonLink>
            </div>

            <dl
              className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-5 motion-safe:animate-rise cine:[@media(max-height:47rem)]:hidden"
              style={rise(1.1)}
            >
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end">
                  <dt className="text-xs text-text/70 sm:text-sm">{fact.label}</dt>
                  <dd className="text-xl font-semibold sm:text-2xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Darkens the whole frame as the camera leaves; driven by scroll only */}
        <div data-hero="veil" aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-ink to-transparent" />
      </div>
    </HeroMotion>
  );
}
