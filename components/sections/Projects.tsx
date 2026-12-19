import { ArrowUpRight } from "lucide-react";
import { AdminDiagram } from "@/components/diagrams/AdminDiagram";
import { LearningDiagram } from "@/components/diagrams/LearningDiagram";
import { MicroFrontendDiagram } from "@/components/diagrams/MicroFrontendDiagram";
import { PlatformDiagram } from "@/components/diagrams/PlatformDiagram";
import { WorkflowDiagram } from "@/components/diagrams/WorkflowDiagram";
import { ProjectsMotion } from "@/components/motion/ProjectsMotion";
import { TiltCard } from "@/components/motion/TiltCard";
import { buttonClass } from "@/components/ui/ButtonLink";
import { ProjectDetails } from "@/components/ui/ProjectDetails";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/TagList";
import { projects, type Project, type ProjectVisual } from "@/content/projects";

const visuals: Record<ProjectVisual, () => React.ReactNode> = {
  workflow: WorkflowDiagram,
  microfrontends: MicroFrontendDiagram,
  platform: PlatformDiagram,
  admin: AdminDiagram,
  learning: LearningDiagram,
};

const label = "font-mono text-[0.7rem] tracking-[0.2em] text-muted uppercase";

/** Compact cards show this many technologies; the details dialog lists them all. */
const MAX_TAGS = 6;

function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  const Visual = visuals[project.visual];
  const featured = Boolean(project.featured);
  // Featured: visual beside text from lg. Others: wide horizontal rows from md, alternating sides.
  const tags =
    featured || project.stack.length <= MAX_TAGS
      ? project.stack
      : [...project.stack.slice(0, MAX_TAGS), `+${project.stack.length - MAX_TAGS} more`];

  return (
    <article data-projects="card" data-featured={featured}>
      <TiltCard max={2.5} className="group relative h-full rounded-3xl bg-line/80 p-px [--mx:50%] [--my:50%]">
        {/* Gradient border, revealed on hover or keyboard focus */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-3xl bg-linear-to-br from-blue via-violet to-blue/30 opacity-0 transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-100"
        />

        <div
          className={`relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-linear-to-b from-raised to-surface ${
            featured
              ? "lg:grid lg:grid-cols-[1.1fr_1fr]"
              : `md:grid ${flip ? "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"}`
          }`}
        >
          {/* Spotlight that follows the pointer */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_circle_at_var(--mx)_var(--my),rgb(139_92_246/0.13),transparent_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          <div
            className={`relative border-b border-line bg-linear-to-br from-blue/10 via-ink/40 to-violet/10 p-5 sm:p-8 ${
              featured ? "lg:border-r lg:border-b-0 lg:p-10" : `md:border-b-0 lg:p-10 ${flip ? "md:order-last md:border-l" : "md:border-r"}`
            }`}
          >
            <Visual />
          </div>

          <div className={`relative flex flex-col p-5 sm:p-8 ${featured ? "lg:p-10" : "lg:px-10"}`}>
            <p data-projects="reveal" className="font-mono text-xs tracking-wider text-violet uppercase">
              {project.category}
            </p>
            <h3 data-projects="reveal" className={`mt-2 font-semibold tracking-tight ${featured ? "text-2xl sm:text-3xl" : "text-2xl"}`}>
              {project.title}
            </h3>
            <p data-projects="reveal" className="mt-3 leading-relaxed text-muted">
              {project.summary}
            </p>

            <div data-projects="reveal" className={featured ? "mt-6" : "mt-5"}>
              <h4 className={label}>Key engineering contributions</h4>
              <ul
                className={`mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-text/80 marker:text-blue ${
                  // Phones show one point fewer; the details dialog has them all.
                  featured ? "max-sm:[&>li:nth-child(n+3)]:hidden" : "max-sm:[&>li:nth-child(n+2)]:hidden"
                }`}
              >
                {project.contributions.slice(0, featured ? 3 : 2).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div data-projects="reveal" className={featured ? "mt-6" : "mt-5"}>
              <h4 className={`mb-3 ${label}`}>Technologies</h4>
              <TagList items={tags} label={`${project.title} technologies`} />
            </div>

            <div data-projects="reveal" className={`mt-auto flex flex-col gap-3 sm:flex-row ${featured ? "pt-8" : "pt-6"}`}>
              <ProjectDetails project={project} />
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noreferrer" className={buttonClass("secondary")}>
                  View on GitHub <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </TiltCard>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Featured projects" title="Selected work." intro="From agentic AI tooling to enterprise supply-chain platforms and serverless web products.">
      <ProjectsMotion className="grid grid-cols-1 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} flip={index % 2 === 0} />
        ))}
      </ProjectsMotion>
    </Section>
  );
}
