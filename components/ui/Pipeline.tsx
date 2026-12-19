/** Steps joined by short glowing links. On phones the links hide, since steps wrap onto new rows. */
export function Pipeline({ steps, label, motion }: { steps: string[]; label: string; motion: string }) {
  return (
    <ol aria-label={label} className="flex flex-wrap items-center gap-x-1.5 gap-y-2 sm:gap-x-0">
      {steps.map((step, index) => (
        <li key={step} className="flex items-center">
          {index > 0 && (
            <span
              aria-hidden="true"
              data-motion={`${motion}-link`}
              className="mx-1.5 hidden h-px w-4 origin-left sm:block bg-linear-to-r from-blue to-violet shadow-[0_0_6px_var(--color-violet)]"
            />
          )}
          <span
            data-motion={`${motion}-step`}
            className="rounded-full border border-violet/40 bg-violet/10 px-3 py-1 font-mono text-xs text-text/90"
          >
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
