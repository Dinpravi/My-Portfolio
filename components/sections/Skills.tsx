import { SkillsMotion } from "@/components/motion/SkillsMotion";
import { Card } from "@/components/ui/Card";
import { Pipeline } from "@/components/ui/Pipeline";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/TagList";
import { skillGroups, type SkillGroup } from "@/content/skills";

/*
 * Geometry of the connection line, shared by its pieces:
 * the hub is 3rem wide, so the line runs 1.5rem in from the card edge;
 * node rows are 1.5rem apart; a chip row's centre sits 0.8125rem below its top.
 */
const BRANCH_Y = "top-[0.8125rem]";
const LINE =
  "left-0 w-px origin-top bg-linear-to-b from-blue to-violet shadow-[0_0_6px_var(--color-blue)] transition-shadow duration-500 group-hover:shadow-[0_0_10px_var(--color-violet)]";

function SkillCard({ group }: { group: SkillGroup }) {
  const { title, blurb, icon: Icon, nodes, pipeline, featured, span } = group;
  const accent = featured ? "violet" : "blue";

  return (
    <article data-skills="card" aria-labelledby={`skills-${title}`} className={`group ${span}`}>
      <Card
        className={`relative h-full overflow-hidden sm:p-8 ${
          featured
            ? "border-violet/40 bg-linear-to-br from-violet/15 via-raised/80 to-surface/40 shadow-xl shadow-violet/10"
            : "bg-linear-to-br from-raised/80 to-surface/40"
        }`}
      >
        <span
          aria-hidden="true"
          data-skills="edge"
          className="absolute inset-x-0 top-0 h-px origin-left bg-linear-to-r from-blue via-violet to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-violet/10 blur-3xl transition-colors duration-500 group-hover:bg-violet/20"
        />

        <div className="relative flex items-center gap-4">
          <span
            data-skills="hub"
            className={`grid size-12 shrink-0 place-items-center rounded-xl border ${
              accent === "violet"
                ? "border-violet/40 bg-violet/15 shadow-[0_0_24px_rgb(139_92_246/0.35)]"
                : "border-blue/30 bg-blue/10 shadow-[0_0_24px_rgb(79_125_255/0.25)]"
            }`}
          >
            <Icon className={`size-6 ${accent === "violet" ? "text-violet" : "text-blue"}`} aria-hidden="true" />
          </span>
          <div data-skills="text">
            <h3 id={`skills-${title}`} className="text-xl font-semibold">
              {title}
            </h3>
            <p className="mt-0.5 text-sm text-muted">{blurb}</p>
          </div>
        </div>

        {/* Nodes hang off one line that starts at the hub */}
        <ul className="relative mt-6 ml-6 space-y-6">
          {nodes.map((node, index) => (
            <li key={node.join()} data-skills="node" className="relative pl-6">
              {/* Lead-in from the hub (first node only), and a tail down to the next node's dot.
                  The tail runs from this dot, so chips wrapping onto two rows never break the line. */}
              {index === 0 && (
                <span aria-hidden="true" data-skills="segment" className={`absolute -top-6 h-[calc(1.5rem+0.8125rem)] ${LINE}`} />
              )}
              {index < nodes.length - 1 && (
                <span aria-hidden="true" data-skills="tail" className={`absolute top-[0.8125rem] -bottom-[calc(1.5rem+0.8125rem)] ${LINE}`} />
              )}
              <span
                aria-hidden="true"
                data-skills="dot"
                className={`absolute -left-[3px] ${BRANCH_Y} size-[7px] -translate-y-1/2 rounded-full bg-white ${accent === "violet" ? "shadow-[0_0_8px_2px_var(--color-violet)]" : "shadow-[0_0_8px_2px_var(--color-blue)]"}`}
              />
              <span
                aria-hidden="true"
                data-skills="branch"
                className={`absolute left-1 ${BRANCH_Y} h-px w-4 origin-left bg-linear-to-r from-violet/80 to-transparent`}
              />
              <TagList items={node} label={node.join(", ")} />
            </li>
          ))}
        </ul>

        {pipeline && (
          <div className="relative mt-8 border-t border-white/10 pt-6">
            <h4 className="mb-3 font-mono text-[0.7rem] tracking-[0.2em] text-muted uppercase">Agentic workflow</h4>
            <Pipeline steps={pipeline} label="Agentic workflow stages" motion="skills" />
          </div>
        )}
      </Card>
    </article>
  );
}

export function Skills() {
  return (
    <Section id="skills" tone="surface" eyebrow="Technical skills" title="The toolkit." intro="What I reach for, grouped by where it sits in the stack.">
      <SkillsMotion className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group) => (
          <SkillCard key={group.title} group={group} />
        ))}
      </SkillsMotion>
    </Section>
  );
}
