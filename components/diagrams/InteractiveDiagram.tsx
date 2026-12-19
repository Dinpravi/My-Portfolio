"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { diagrams, type Diagram, type DiagramId } from "@/content/architecture";
import { gsap } from "@/lib/gsap";

interface Link {
  d: string;
  end: [number, number];
}

const edgeKey = (edge: { from: string; to: string }) => `${edge.from}-${edge.to}`;

/**
 * A curved path between two boxes. Boxes that share a column (overlap horizontally) connect
 * top to bottom; boxes that share a row connect side to side; otherwise the larger gap decides.
 */
function connect(a: DOMRect, b: DOMRect, origin: DOMRect): Link {
  const ax = a.left - origin.left;
  const ay = a.top - origin.top;
  const bx = b.left - origin.left;
  const by = b.top - origin.top;
  const acx = ax + a.width / 2;
  const acy = ay + a.height / 2;
  const bcx = bx + b.width / 2;
  const bcy = by + b.height / 2;
  const dx = bcx - acx;
  const dy = bcy - acy;

  const shareColumn = ax < bx + b.width && bx < ax + a.width;
  const shareRow = ay < by + b.height && by < ay + a.height;
  const sideToSide = shareColumn ? false : shareRow ? true : Math.abs(dx) > Math.abs(dy);

  if (sideToSide) {
    const sx = dx > 0 ? ax + a.width : ax;
    const ex = dx > 0 ? bx : bx + b.width;
    const mx = (sx + ex) / 2;
    return { d: `M${sx},${acy} C${mx},${acy} ${mx},${bcy} ${ex},${bcy}`, end: [ex, bcy] };
  }
  const sy = dy > 0 ? ay + a.height : ay;
  const ey = dy > 0 ? by : by + b.height;
  const my = (sy + ey) / 2;
  return { d: `M${acx},${sy} C${acx},${my} ${bcx},${my} ${bcx},${ey}`, end: [bcx, ey] };
}

/**
 * An architecture diagram whose connections are measured from the laid-out nodes, so one
 * set of data works for the mobile and desktop grids. Hover, focus or tap a node to inspect it.
 */
export function InteractiveDiagram({ id }: { id: DiagramId }) {
  const diagram: Diagram = diagrams[id];
  const inspectorId = `${id}-inspector`;

  const stage = useRef<HTMLDivElement>(null);
  const nodeElements = useRef(new Map<string, HTMLElement>());
  const [links, setLinks] = useState<Record<string, Link> | null>(null);
  const [active, setActive] = useState(diagram.nodes[0].id);
  // While the pointer or focus is in the diagram, unrelated parts dim.
  const [exploring, setExploring] = useState(false);

  // Measure connections whenever the layout changes.
  useEffect(() => {
    const element = stage.current;
    if (!element) return;

    const measure = () => {
      const origin = element.getBoundingClientRect();
      const next: Record<string, Link> = {};
      for (const edge of diagram.edges) {
        const from = nodeElements.current.get(edge.from);
        const to = nodeElements.current.get(edge.to);
        if (from && to) next[edgeKey(edge)] = connect(from.getBoundingClientRect(), to.getBoundingClientRect(), origin);
      }
      setLinks(next);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    nodeElements.current.forEach((node) => observer.observe(node));
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [diagram]);

  // Reveal once, after the connections exist: nodes rise in, then the connections draw.
  const ready = links !== null;
  useEffect(() => {
    const element = stage.current;
    if (!ready || !element) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.85) return;

      const q = gsap.utils.selector(element);
      const tracks = Array.from(element.querySelectorAll<SVGPathElement>('[data-diagram="track"]'));
      tracks.forEach((track) => {
        const length = track.getTotalLength();
        gsap.set(track, { strokeDasharray: length, strokeDashoffset: length });
      });

      gsap
        .timeline({ scrollTrigger: { trigger: element, start: "top 80%", once: true } })
        .from(q('[data-diagram="node"]'), {
          opacity: 0,
          y: 20,
          scale: 0.95,
          stagger: 0.08,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "opacity,transform",
        })
        .to(
          tracks,
          {
            strokeDashoffset: 0,
            stagger: 0.08,
            duration: 0.8,
            ease: "power2.inOut",
            clearProps: "strokeDasharray,strokeDashoffset",
          },
          "<0.3",
        )
        .from(q('[data-diagram="flow"]'), { opacity: 0, duration: 0.6, clearProps: "opacity" }, ">-0.2");
    });

    return () => media.revert();
  }, [ready]);

  const linked = new Set(
    diagram.edges.flatMap((edge) => (edge.from === active ? [edge.to] : edge.to === active ? [edge.from] : [])),
  );
  const current = diagram.nodes.find((node) => node.id === active)!;
  const titleOf = (nodeId: string) => diagram.nodes.find((node) => node.id === nodeId)!.title;
  const connections = diagram.edges.filter((edge) => edge.from === active || edge.to === active);

  return (
    <div>
      <div
        ref={stage}
        className={`relative ${diagram.grid}`}
        onPointerEnter={() => setExploring(true)}
        onPointerLeave={() => setExploring(false)}
        onFocus={() => setExploring(true)}
        onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setExploring(false)}
      >
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
          {links &&
            diagram.edges.map((edge) => {
              const link = links[edgeKey(edge)];
              if (!link) return null;
              const lit = edge.from === active || edge.to === active;
              return (
                <g
                  key={edgeKey(edge)}
                  className={`transition-opacity duration-300 ${exploring && !lit ? "opacity-25" : "opacity-100"}`}
                >
                  <path
                    data-diagram="track"
                    d={link.d}
                    fill="none"
                    strokeWidth={lit ? 2 : 1.5}
                    className={`transition-[stroke] duration-300 ${lit ? "stroke-violet/80" : "stroke-blue/35"}`}
                  />
                  <path
                    data-diagram="flow"
                    d={link.d}
                    fill="none"
                    strokeWidth={lit ? 2.5 : 2}
                    strokeLinecap="round"
                    strokeDasharray="2 12"
                    className={`motion-safe:animate-dash ${lit ? "stroke-white" : "stroke-blue"}`}
                  />
                  <circle cx={link.end[0]} cy={link.end[1]} r={3} className={lit ? "fill-violet" : "fill-blue/70"} />
                </g>
              );
            })}
        </svg>

        {diagram.nodes.map((node) => {
          const Icon = node.icon;
          const isActive = node.id === active;
          const isLinked = linked.has(node.id);
          return (
            <button
              key={node.id}
              ref={(element) => {
                if (element) nodeElements.current.set(node.id, element);
                else nodeElements.current.delete(node.id);
              }}
              type="button"
              data-diagram="node"
              aria-pressed={isActive}
              aria-controls={inspectorId}
              onPointerEnter={() => setActive(node.id)}
              onFocus={() => setActive(node.id)}
              onClick={() => setActive(node.id)}
              className={`relative flex min-h-16 items-center gap-2 rounded-2xl border p-3 text-left sm:gap-3 backdrop-blur-md transition duration-300 ${node.place} ${diagram.nodeClass ?? ""} ${
                isActive
                  ? "border-violet/70 bg-violet/15 shadow-[0_0_28px_rgb(139_92_246/0.35)]"
                  : isLinked
                    ? "border-blue/50 bg-white/[0.07]"
                    : "border-white/10 bg-white/[0.04] hover:border-white/20"
              } ${exploring && !isActive && !isLinked ? "opacity-45" : ""}`}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink/70 sm:size-9">
                <Icon className={`size-[1.125rem] transition-colors ${isActive ? "text-violet" : "text-blue"}`} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm leading-tight font-medium">{node.title}</span>
                <span className="mt-1 block font-mono text-[0.65rem] leading-tight wrap-anywhere text-muted">{node.kind}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={inspectorId}
        aria-live="polite"
        className="mt-10 min-h-44 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6"
      >
        <p className="font-mono text-[0.7rem] tracking-[0.2em] text-violet uppercase">{current.kind}</p>
        <h4 className="mt-1 text-lg font-semibold">{current.title}</h4>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{current.description}</p>
        {connections.length > 0 && (
          <ul aria-label="Connections" className="mt-4 flex flex-wrap gap-2">
            {connections.map((edge) => {
              const outgoing = edge.from === active;
              const Arrow = outgoing ? ArrowRight : ArrowLeft;
              return (
                <li
                  key={edgeKey(edge)}
                  className="flex items-center gap-1.5 rounded-full border border-line bg-ink/60 px-3 py-1 text-xs"
                >
                  <Arrow className="size-3.5 text-blue" aria-label={outgoing ? "To" : "From"} />
                  <span className="text-text">{titleOf(outgoing ? edge.to : edge.from)}</span>
                  <span className="text-muted">· {edge.label}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
