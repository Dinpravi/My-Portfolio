import { BookOpen, ClipboardCheck, Play, Radio } from "lucide-react";

const modules = [
  { label: "Course material", icon: BookOpen },
  { label: "Live class", icon: Radio },
  { label: "Test engine", icon: ClipboardCheck },
];

/** Abstract learning portal: a video lesson, course modules and progress. No real screens or data. */
export function LearningDiagram() {
  return (
    <figure aria-label="Abstract view of a learning platform" className="flex h-full flex-col justify-center">
      <div className="overflow-hidden rounded-2xl border border-line bg-ink/90 shadow-xl shadow-black/30">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} aria-hidden="true" className="size-2 rounded-full bg-line" />
          ))}
          <span aria-hidden="true" className="ml-2 h-4 flex-1 rounded-full bg-raised" />
        </div>

        <div aria-hidden="true" className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-3 p-4">
          <div data-platform="item" className="relative grid aspect-video place-items-center rounded-lg border border-line bg-linear-to-br from-blue/20 via-ink to-violet/20">
            <span className="grid size-8 place-items-center rounded-full bg-text/90 shadow-lg shadow-violet/30">
              <Play className="size-3.5 translate-x-px fill-ink text-ink" />
            </span>
            <span className="absolute inset-x-2 bottom-2 h-1 overflow-hidden rounded-full bg-text/15">
              <span className="block h-full w-2/5 rounded-full bg-text/70" />
            </span>
          </div>

          <div className="min-w-0 space-y-2">
            {modules.map(({ label, icon: Icon }) => (
              <div key={label} data-platform="item" className="flex min-w-0 items-center gap-2 rounded-lg border border-line bg-raised px-2 py-1.5">
                <Icon className="size-3.5 shrink-0 text-blue" />
                <span className="truncate font-mono text-[0.55rem] text-text/80">{label}</span>
              </div>
            ))}
          </div>

          <div data-platform="item" className="col-span-2 pt-1">
            <div className="flex justify-between font-mono text-[0.6rem] text-muted">
              <span>Learn</span>
              <span>Test</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-raised">
              <div data-platform="progress" className="h-full w-3/5 origin-left rounded-full bg-linear-to-r from-blue to-violet" />
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
