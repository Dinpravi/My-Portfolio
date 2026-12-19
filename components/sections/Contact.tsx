import { Mail } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-16 overflow-hidden border-t border-line/60 py-28 sm:py-40">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgb(139_92_246/0.28),transparent_65%)]" />
      <Reveal className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="font-mono text-xs tracking-[0.25em] text-violet uppercase">Contact</p>
        <h2 id="contact-title" className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          Let&apos;s build the <span className="text-gradient">next chapter.</span>
        </h2>
        <p className="mt-5 text-lg text-muted">Open to conversations about full stack, platform and AI engineering.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={`mailto:${site.email}`}>
            <Mail className="size-4" aria-hidden="true" /> Email me
          </ButtonLink>
          <ButtonLink href={site.linkedin} target="_blank" rel="noreferrer" variant="secondary">
            <LinkedInIcon className="size-4" /> LinkedIn
          </ButtonLink>
          <ButtonLink href={site.github} target="_blank" rel="noreferrer" variant="secondary">
            <GitHubIcon className="size-4" /> GitHub
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
