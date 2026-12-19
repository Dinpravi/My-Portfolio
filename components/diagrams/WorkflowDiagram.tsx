import { ChartColumn, CodeXml, FileText, ShieldCheck, Ticket } from "lucide-react";

const steps = [
  { label: "Plan", note: "Ticket to plan", icon: FileText },
  { label: "Execute", note: "Claude Code", icon: CodeXml },
  { label: "Validate", note: "Independent tests", icon: ShieldCheck },
  { label: "Report", note: "What is open", icon: ChartColumn },
];

/** Plan → Execute → Validate → Report. ProjectsMotion draws it and runs a light through it. */
export function WorkflowDiagram() {
  return (
    <figure data-flow="root" className="flex h-full flex-col justify-center">
      <p className="mb-8 flex items-center gap-2 font-mono text-xs text-muted">
        <Ticket className="size-4 text-violet" aria-hidden="true" />
        Plain-text ticket in, safety checked
      </p>

      <div className="relative">
        {/* Track runs between the centres of the first and last step (size-14 → centre at 1.75rem). */}
        <span aria-hidden="true" className="absolute inset-x-[12.5%] top-7 h-px bg-line" />
        <span
          aria-hidden="true"
          data-flow="line"
          className="absolute inset-x-[12.5%] top-7 h-px origin-left bg-linear-to-r from-blue to-violet"
        />
        <span aria-hidden="true" className="absolute inset-x-[12.5%] top-7 h-0">
          <span data-flow="mover" className="absolute inset-x-0 top-0">
            <span
              data-flow="dot"
              className="absolute -top-[3px] -left-[3px] size-1.5 rounded-full bg-white opacity-0 shadow-[0_0_10px_3px_var(--color-blue)]"
            />
          </span>
        </span>

        <ol aria-label="Workflow" className="relative grid grid-cols-4 gap-2">
          {steps.map(({ label, note, icon: Icon }) => (
            <li key={label} data-flow="step" className="group/step flex flex-col items-center text-center">
              <span className="grid size-14 place-items-center rounded-2xl border border-line bg-ink transition duration-500 group-data-[active=true]/step:border-violet group-data-[active=true]/step:shadow-[0_0_28px_rgb(139_92_246/0.5)]">
                <Icon
                  className="size-6 text-blue transition-colors duration-500 group-data-[active=true]/step:text-violet"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-3 text-sm font-medium">{label}</span>
              <span className="mt-0.5 font-mono text-[0.65rem] leading-tight text-muted">{note}</span>
            </li>
          ))}
        </ol>
      </div>

      <figcaption className="mt-8 text-xs leading-relaxed text-muted">
        Every step saves a record, so each run can be audited afterwards.
      </figcaption>
    </figure>
  );
}
