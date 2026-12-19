import { MousePointerClick } from "lucide-react";
import { InteractiveDiagram } from "@/components/diagrams/InteractiveDiagram";
import { ArchitectureMotion } from "@/components/motion/ArchitectureMotion";
import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { diagrams, principles, type DiagramId } from "@/content/architecture";

function Showcase({ id }: { id: DiagramId }) {
  const diagram = diagrams[id];
  return (
    <article aria-labelledby={`${id}-title`} className="relative overflow-hidden rounded-3xl border border-line bg-ink/60 p-5 sm:p-8 lg:p-10">
      {/* Neon light for the glass to blur, plus a faint blueprint grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-24 -left-24 size-96 rounded-full bg-blue/15 blur-3xl" />
        <div className="absolute -right-24 -bottom-24 size-96 rounded-full bg-violet/15 blur-3xl" />
      </div>

      <Reveal className="relative mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-wider text-violet uppercase">{diagram.eyebrow}</p>
          <h3 id={`${id}-title`} className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            {diagram.title}
          </h3>
          <p className="mt-2 text-muted">{diagram.summary}</p>
        </div>
        <p className="flex shrink-0 items-center gap-1.5 font-mono text-xs text-muted">
          <MousePointerClick className="size-4 text-blue" aria-hidden="true" />
          Hover or tap a part
        </p>
      </Reveal>

      <div className="relative">
        <InteractiveDiagram id={id} />
      </div>
    </article>
  );
}

export function Architecture() {
  return (
    <Section
      id="architecture"
      tone="surface"
      eyebrow="Architecture & engineering"
      title="Systems that teams can ship into."
      intro="Two systems I have built, mapped out. Each part explains what it does and how it connects."
    >
      <div className="space-y-8">
        <Showcase id="microFrontends" />
        <Showcase id="softwareFactory" />
      </div>

      <ArchitectureMotion>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(({ title, text, icon: Icon }) => (
            <div key={title} data-arch="principle">
              <Card className="h-full">
                <span data-arch="icon" className="grid size-11 place-items-center rounded-xl border border-violet/30 bg-violet/10">
                  <Icon className="size-5 text-violet" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </Card>
            </div>
          ))}
        </div>
      </ArchitectureMotion>
    </Section>
  );
}
