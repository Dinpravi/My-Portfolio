import { JourneyMotion } from "@/components/motion/JourneyMotion";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/TagList";
import { roles, type Role } from "@/content/experience";

const label = "font-mono text-[0.7rem] tracking-[0.2em] text-muted uppercase";

function RoleCard({ role }: { role: Role }) {
  return (
    <Card className="relative overflow-hidden bg-linear-to-br from-raised/90 to-surface/60 shadow-xl shadow-black/30 transition duration-700 group-data-[lit=true]:border-violet/45 group-data-[lit=true]:shadow-violet/10 sm:p-8">
      {/* Light along the top edge of the active card */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet to-transparent transition-opacity duration-700 group-data-[lit=false]:opacity-0"
      />

      <div data-journey="head">
        <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{role.company}</h3>
        <p className="text-gradient mt-1 w-fit text-lg font-medium">{role.title}</p>
        <p className="mt-3 w-fit rounded-full border border-line bg-ink/60 px-3 py-1 font-mono text-xs text-text/85">
          {role.period}
        </p>
        <p className="mt-4 leading-relaxed text-muted">{role.summary}</p>
      </div>

      <div data-journey="highlights" className="mt-6">
        <h4 className={label}>Key contributions</h4>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-blue">
          {role.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>

      {role.metrics && (
        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {role.metrics.map((metric) => (
            <div key={metric.label} data-journey="metric" className="flex flex-col-reverse justify-end rounded-xl border border-line bg-ink/60 p-3">
              <dt className="text-xs text-muted">{metric.label}</dt>
              <dd data-journey="value" className="text-2xl font-semibold tabular-nums">{metric.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div data-journey="stack" className="mt-6 border-t border-line pt-5">
        <h4 className={`mb-3 ${label}`}>Technologies</h4>
        <TagList items={role.stack} label={`Technologies used at ${role.company}`} />
      </div>
    </Card>
  );
}

export function CareerJourney() {
  return (
    <Section id="journey" eyebrow="Career journey" title="Eight years, three chapters." intro="From responsive pages to enterprise platform engineering.">
      <div className="relative">
        {/* Static ambient light behind the timeline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_22%_18%_at_24%_20%,rgb(79_125_255/0.13),transparent_100%),radial-gradient(ellipse_22%_18%_at_76%_52%,rgb(139_92_246/0.14),transparent_100%),radial-gradient(ellipse_22%_14%_at_24%_84%,rgb(79_125_255/0.11),transparent_100%)]"
        />

        <JourneyMotion>
          <ol className="space-y-14 lg:space-y-24">
            {roles.map((role, index) => {
              const cardLeft = index % 2 === 1;
              const year = role.period.match(/\d{4}/)?.[0];

              return (
                <li
                  key={role.company}
                  data-journey="role"
                  data-side={cardLeft ? "left" : "right"}
                  className="group relative pl-8 lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-24 lg:pl-0"
                >
                  <span
                    aria-hidden="true"
                    data-journey="dot"
                    className="absolute top-1.5 left-0 size-[11px] rounded-full bg-violet shadow-[0_0_14px_var(--color-violet)] ring-4 ring-violet/25 transition duration-500 data-[lit=false]:scale-75 data-[lit=false]:bg-line data-[lit=false]:shadow-none data-[lit=false]:ring-transparent lg:left-1/2 lg:-ml-1.5"
                  />
                  {/* Branch from the line to the card */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-[11px] hidden h-px w-12 from-violet to-transparent transition-opacity duration-700 group-data-[lit=false]:opacity-0 lg:block ${
                      cardLeft ? "right-[calc(50%+8px)] bg-linear-to-l" : "left-[calc(50%+8px)] bg-linear-to-r"
                    }`}
                  />

                  <div className={`mb-4 lg:sticky lg:top-28 lg:mb-0 ${cardLeft ? "lg:order-2" : "lg:text-right"}`}>
                    <div data-journey="period">
                      <p className="font-mono text-xs tracking-[0.25em] text-violet uppercase">Chapter 0{index + 1}</p>
                      <p aria-hidden="true" className="text-gradient mt-1 hidden text-8xl leading-none font-semibold tracking-tighter opacity-60 lg:block">
                        {year}
                      </p>
                    </div>
                  </div>

                  <div data-journey="card">
                    <RoleCard role={role} />
                  </div>
                </li>
              );
            })}
          </ol>
        </JourneyMotion>
      </div>
    </Section>
  );
}
