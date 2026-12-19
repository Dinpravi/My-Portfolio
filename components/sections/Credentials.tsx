import { BadgeCheck, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { certifications, education } from "@/content/credentials";

export function Credentials() {
  return (
    <Section id="education" tone="surface" eyebrow="Education & certifications" title="Foundations and continued learning.">
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <h3 className="mb-5 flex items-center gap-2 text-xl font-semibold">
            <GraduationCap className="size-6 text-blue" aria-hidden="true" /> Education
          </h3>
          <ul className="space-y-4">
            {education.map((item) => (
              <li key={item.title}>
                <Card>
                  <p className="font-mono text-xs text-muted">{item.year}</p>
                  <p className="mt-2 text-lg font-medium">{item.title}</p>
                  <p className="text-sm text-muted">{item.detail} · {item.school}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <h3 className="mb-5 flex items-center gap-2 text-xl font-semibold">
            <BadgeCheck className="size-6 text-violet" aria-hidden="true" /> Certifications
          </h3>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-raised/50 px-6">
            {certifications.map((item) => (
              <li key={item.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted">{item.issuer}</p>
                </div>
                {item.date && <p className="shrink-0 font-mono text-xs text-muted">{item.date}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
