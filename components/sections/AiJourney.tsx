import { ArrowRight } from "lucide-react";
import { AiJourneyMotion } from "@/components/motion/AiJourneyMotion";
import { Pipeline } from "@/components/ui/Pipeline";
import { Section } from "@/components/ui/Section";
import { stages } from "@/content/ai";

export function AiJourney() {
  return (
    <Section id="ai" eyebrow="AI engineering journey" title="From web apps to agentic engineering." intro="How I went from building web apps to engineering with AI, and building AI systems of my own.">
      <div className="relative">
        {/* Light shifts from blue to violet down the story. Clipped, so it never widens the page on phones. */}
        <div aria-hidden="true" className="pointer-events-none absolute -inset-x-5 inset-y-0 overflow-hidden sm:-inset-x-8">
          <div className="absolute top-0 left-1/4 size-[28rem] rounded-full bg-blue/10 blur-3xl" />
          <div className="absolute right-0 bottom-0 size-[32rem] rounded-full bg-violet/15 blur-3xl" />
        </div>

        <AiJourneyMotion>
          <div className="relative">
            {/* Spine: a dim track, a glowing fill drawn with scroll, and a light at its tip. Centred on the markers. */}
            <span aria-hidden="true" className="absolute top-5 bottom-5 left-5 w-px bg-line sm:top-7 sm:bottom-7 sm:left-7" />
            <span
              aria-hidden="true"
              className="absolute top-5 bottom-5 left-[19px] w-[3px] drop-shadow-[0_0_6px_var(--color-violet)] sm:top-7 sm:bottom-7 sm:left-[27px]"
            >
              <span data-ai="spine" className="absolute inset-0 origin-top rounded-full bg-linear-to-b from-blue to-violet" />
              <span
                data-ai="tip"
                className="absolute -top-1 -left-[2.5px] size-2 rounded-full bg-white opacity-0 shadow-[0_0_12px_4px_var(--color-violet)]"
              />
            </span>

            <ol className="relative space-y-14 sm:space-y-20">
              {stages.map((stage, index) => {
                const Icon = stage.icon;
                return (
                  <li
                    key={stage.title}
                    data-ai="stage"
                    className="group relative pl-16 sm:pl-24 lg:grid lg:grid-cols-[13rem_1fr] lg:gap-x-12"
                  >
                    <span
                      data-ai="marker"
                      aria-hidden="true"
                      className="absolute top-0 left-0 grid size-10 place-items-center rounded-full border border-violet/60 bg-ink shadow-[0_0_20px_rgb(139_92_246/0.45)] transition duration-500 group-data-[lit=false]:border-line group-data-[lit=false]:shadow-none sm:size-14"
                    >
                      {stage.current && (
                        <span className="absolute inset-0 rounded-full border border-violet/60 motion-safe:animate-ping" />
                      )}
                      <Icon className="size-4 text-violet transition-colors duration-500 group-data-[lit=false]:text-muted sm:size-6" />
                    </span>

                    <div data-ai="meta" className="mb-4 lg:mb-0">
                      <p
                        data-ai="number"
                        aria-hidden="true"
                        className="text-gradient text-5xl leading-none font-semibold tracking-tighter opacity-70 sm:text-7xl"
                      >
                        0{index + 1}
                      </p>
                      <p className="mt-3 font-mono text-xs tracking-[0.2em] text-violet uppercase">
                        <span className="sr-only">Chapter {index + 1}: </span>
                        {stage.context}
                      </p>
                    </div>

                    <div
                      data-ai="card"
                      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition-colors duration-700 group-data-[lit=true]:border-violet/40 sm:p-8"
                    >
                      <span
                        aria-hidden="true"
                        data-ai="sweep"
                        className="absolute inset-x-0 top-0 h-px origin-left bg-linear-to-r from-blue via-violet to-transparent"
                      />
                      <div data-ai="body">
                        <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{stage.title}</h3>
                        <p className="mt-3 max-w-2xl leading-relaxed text-muted">{stage.text}</p>
                        {stage.pipeline && (
                          <div className="mt-5">
                            <Pipeline steps={stage.pipeline} label="Factory stages" motion="ai" />
                          </div>
                        )}
                        {stage.link && (
                          <a href={stage.link.href} className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-blue hover:underline">
                            {stage.link.label} <ArrowRight className="size-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </AiJourneyMotion>
      </div>
    </Section>
  );
}
