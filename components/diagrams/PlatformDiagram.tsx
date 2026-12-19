import { Globe, GraduationCap, Search } from "lucide-react";

/** Abstract student platform: search, destinations and an application flow. No real screens. */
export function PlatformDiagram() {
  return (
    <figure aria-label="Abstract view of a study abroad platform" className="flex h-full flex-col justify-center">
      <div className="overflow-hidden rounded-2xl border border-line bg-ink/90 shadow-xl shadow-black/30">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} aria-hidden="true" className="size-2 rounded-full bg-line" />
          ))}
          <span aria-hidden="true" className="ml-2 h-4 flex-1 rounded-full bg-raised" />
        </div>

        <div aria-hidden="true" className="space-y-3 p-4">
          <div data-platform="item" className="flex items-center gap-2">
            <GraduationCap className="size-5 text-violet" />
            <span className="h-2 w-2/5 rounded-full bg-text/70" />
          </div>
          <div data-platform="item" className="flex items-center gap-2 rounded-lg border border-line bg-raised px-3 py-2">
            <Search className="size-3.5 text-muted" />
            <span className="font-mono text-[0.6rem] text-muted">Explore universities</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((card) => (
              <div key={card} data-platform="item" className="rounded-lg border border-line bg-linear-to-br from-blue/10 to-violet/10 p-2">
                <Globe className="size-4 text-blue" />
                <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-text/40" />
                <span className="mt-1 block h-1.5 w-1/2 rounded-full bg-muted/30" />
              </div>
            ))}
          </div>
          <div data-platform="item" className="pt-1">
            <div className="flex justify-between font-mono text-[0.6rem] text-muted">
              <span>Explore</span>
              <span>Apply</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-raised">
              <div data-platform="progress" className="h-full w-2/3 origin-left rounded-full bg-linear-to-r from-blue to-violet" />
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
