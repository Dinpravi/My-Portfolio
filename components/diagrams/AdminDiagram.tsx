import { Building2, ContactRound, LayoutDashboard, Target, Users } from "lucide-react";

const areas = [
  { label: "Students", icon: Users },
  { label: "Counselors", icon: ContactRound },
  { label: "Leads", icon: Target },
  { label: "Institutions", icon: Building2 },
];

/** Abstract admin dashboard: the four areas it manages and a CRUD table. No real screens or data. */
export function AdminDiagram() {
  return (
    <figure aria-label="Abstract view of an admin dashboard" className="flex h-full flex-col justify-center">
      <div className="overflow-hidden rounded-2xl border border-line bg-ink/90 shadow-xl shadow-black/30">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} aria-hidden="true" className="size-2 rounded-full bg-line" />
          ))}
          <span aria-hidden="true" className="ml-2 h-4 flex-1 rounded-full bg-raised" />
        </div>

        <div aria-hidden="true" className="flex">
          <div className="flex flex-col items-center gap-3 border-r border-line px-3 py-4">
            <LayoutDashboard className="size-4 text-violet" />
            {areas.map(({ label, icon: Icon }) => (
              <Icon key={label} className="size-3.5 text-muted" />
            ))}
          </div>

          <div className="min-w-0 flex-1 space-y-3 p-4">
            <div className="grid grid-cols-2 gap-2">
              {areas.map(({ label, icon: Icon }) => (
                <div key={label} data-platform="item" className="flex min-w-0 items-center gap-2 rounded-lg border border-line bg-linear-to-br from-blue/10 to-violet/10 px-2.5 py-2">
                  <Icon className="size-3.5 shrink-0 text-blue" />
                  <span className="truncate font-mono text-[0.6rem] text-text/80">{label}</span>
                </div>
              ))}
            </div>

            <div data-platform="item" className="overflow-hidden rounded-lg border border-line">
              <div className="flex items-center justify-between border-b border-line bg-raised px-2.5 py-1.5 font-mono text-[0.55rem] tracking-wider text-muted uppercase">
                <span>Records</span>
                <span className="flex gap-1.5">
                  {["C", "R", "U", "D"].map((letter) => (
                    <span key={letter} className="rounded bg-ink px-1 text-violet">
                      {letter}
                    </span>
                  ))}
                </span>
              </div>
              {[0, 1, 2].map((row) => (
                <div key={row} className="flex items-center gap-2 border-b border-line/60 px-2.5 py-1.5 last:border-b-0">
                  <span className="size-1.5 rounded-full bg-blue/70" />
                  <span className="h-1.5 w-2/5 rounded-full bg-text/40" />
                  <span className="ml-auto h-1.5 w-1/5 rounded-full bg-muted/30" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
