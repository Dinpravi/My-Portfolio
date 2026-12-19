"use client";

import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useRef } from "react";
import { buttonClass } from "@/components/ui/ButtonLink";
import { TagList } from "@/components/ui/TagList";
import type { Project } from "@/content/projects";

/** "Explore details" button and its dialog. Native <dialog>: focus, Escape and the backdrop come free. */
export function ProjectDetails({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = `${project.slug}-details-title`;

  return (
    <>
      <button ref={trigger} type="button" onClick={() => dialog.current?.showModal()} className={buttonClass("primary")}>
        Explore details<span className="sr-only">: {project.title}</span>
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        // Return focus to the button on every close (Safari does not focus buttons on click).
        onClose={() => trigger.current?.focus()}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-3xl border border-line bg-surface p-0 text-text shadow-2xl shadow-violet/20 backdrop:bg-ink/80 backdrop:backdrop-blur-sm motion-safe:open:animate-rise"
      >
        <div className="relative p-6 sm:p-10">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-blue via-violet to-transparent" />
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-wider text-violet uppercase">{project.category}</p>
              <h3 id={titleId} className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close details"
              className="-mt-1 -mr-2 rounded-full p-2 text-muted transition-colors hover:bg-raised hover:text-text"
            >
              <X className="size-5" />
            </button>
          </div>

          <p className="mt-5 leading-relaxed text-muted">{project.overview}</p>

          <h4 className="mt-8 font-mono text-[0.7rem] tracking-[0.2em] text-muted uppercase">Key engineering contributions</h4>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-text/85 marker:text-blue">
            {project.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h4 className="mt-8 mb-3 font-mono text-[0.7rem] tracking-[0.2em] text-muted uppercase">Technologies</h4>
          <TagList items={project.stack} label={`${project.title} technologies`} />

          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className={buttonClass("secondary", "mt-8")}>
              View on GitHub <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </dialog>
    </>
  );
}
