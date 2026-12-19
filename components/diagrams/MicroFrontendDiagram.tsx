import { Boxes, KeyRound, Route } from "lucide-react";

const shellDuties = ["Routing", "Auth", "Theming", "Logs"];
const modules = ["Remote app", "Remote app", "Widget", "Widget"];

/** A host shell with remote modules loading into it. ProjectsMotion staggers the modules in. */
export function MicroFrontendDiagram() {
  return (
    <figure className="flex h-full flex-col justify-center">
      <div className="overflow-hidden rounded-2xl border border-line bg-ink/90 shadow-xl shadow-black/30">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} aria-hidden="true" className="size-2 rounded-full bg-line" />
          ))}
          <span className="ml-2 font-mono text-[0.65rem] text-muted">host shell</span>
          <span className="ml-auto flex items-center gap-1 rounded-full border border-violet/40 bg-violet/10 px-2 py-0.5 font-mono text-[0.6rem] text-text/85">
            <KeyRound className="size-3 text-violet" aria-hidden="true" /> Keycloak
          </span>
        </div>

        <div className="grid grid-cols-[4.75rem_1fr]">
          <ul aria-label="Shell responsibilities" className="space-y-2 border-r border-line p-3">
            {shellDuties.map((duty) => (
              <li key={duty} className="rounded-md bg-raised px-2 py-1.5 font-mono text-[0.6rem] text-muted">
                {duty}
              </li>
            ))}
          </ul>
          <ul aria-label="Remote modules loaded at runtime" className="grid grid-cols-2 gap-2.5 p-3">
            {modules.map((module, index) => (
              <li key={index} className="rounded-xl border border-dashed border-blue/40 p-1">
                <div data-mfe="module" className="h-full rounded-lg bg-linear-to-br from-blue/15 to-violet/15 p-2.5">
                  <span aria-hidden="true" className="block h-1.5 w-3/4 rounded-full bg-blue/50" />
                  <span aria-hidden="true" className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-violet/40" />
                  <span className="mt-2.5 block font-mono text-[0.6rem] text-text/80">{module}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[0.65rem] text-muted">
        <span className="flex items-center gap-1">
          <Boxes className="size-3.5 text-blue" aria-hidden="true" /> Federation registry
        </span>
        <span className="flex items-center gap-1">
          <Route className="size-3.5 text-blue" aria-hidden="true" /> Hono APIs
        </span>
      </figcaption>
    </figure>
  );
}
