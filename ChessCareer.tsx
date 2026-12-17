"use client";

import * as React from "react";
import { portfolio } from "@content/portfolio";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const BOARD_FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const BOARD_RANKS = [6, 5, 4, 3, 2, 1];

export function ChessCareer() {
  const { career } = portfolio;
  const [activeIndex, setActiveIndex] = React.useState(0);
  const moveRefs = React.useRef<(HTMLElement | null)[]>([]);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-move-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: "-28% 0px -45% 0px",
        threshold: 0.1,
      }
    );

    moveRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeSquares = career.moves
    .slice(0, activeIndex + 1)
    .map((m) => m.square);
  const currentSquare = career.moves[activeIndex]?.square ?? "e4";

  return (
    <section
      id="career"
      className="border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
            Career Game
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {career.heading}
          </h2>
          <p className="mt-3 text-base text-muted">{career.subheading}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky left board & notation line (advances on scroll) */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="rounded-2xl border border-navy/15 bg-navy p-5 text-white shadow-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-navy">
                  Move Line
                </span>
                <span className="font-mono text-xs text-white/70">
                  {career.moves[activeIndex]?.phase}
                </span>
              </div>

              {/* Clickable move progression bar */}
              <ol className="mt-4 space-y-2">
                {career.moves.map((move, idx) => {
                  const isActive = idx === activeIndex;
                  const isReached = idx <= activeIndex;
                  return (
                    <li key={move.id}>
                      <a
                        href={`#move-${move.id}`}
                        onClick={() => setActiveIndex(idx)}
                        className={cn(
                          "flex items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-colors",
                          isActive
                            ? "border-sky-navy/60 bg-navy-surface text-white"
                            : isReached
                            ? "border-white/10 bg-white/5 text-white/85 hover:bg-white/10"
                            : "border-white/5 bg-transparent text-white/60 hover:bg-white/5"
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              "font-mono text-xs font-bold",
                              isActive ? "text-signal-navy" : "text-sky-navy"
                            )}
                          >
                            {move.notation}
                          </span>
                          <span className="text-sm font-semibold">
                            {move.phase}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] text-white/60">
                          {move.period.split("–")[0].trim()}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>

              {/* Architectural coordinate board (strictly geometric, no cartoon pieces) */}
              <div className="mt-5 rounded-xl border border-white/10 bg-navy-surface p-3">
                <div className="grid grid-cols-8 gap-0.5">
                  {BOARD_RANKS.map((rank) =>
                    BOARD_FILES.map((file, fIdx) => {
                      const coord = `${file}${rank}`;
                      const isCurrent = coord === currentSquare;
                      const isVisited = activeSquares.includes(coord);
                      const isDarkSquare = (rank + fIdx) % 2 === 1;
                      return (
                        <div
                          key={coord}
                          title={coord}
                          className={cn(
                            "flex aspect-square items-center justify-center rounded-[2px] font-mono text-[9px] font-semibold transition-colors",
                            isCurrent
                              ? "bg-signal-navy text-navy ring-2 ring-white"
                              : isVisited
                              ? "bg-cobalt text-white"
                              : isDarkSquare
                              ? "bg-white/10 text-white/30"
                              : "bg-white/[0.03] text-white/20"
                          )}
                        >
                          {isVisited ? coord : ""}
                        </div>
                      );
                    })
                  )}
                </div>
                <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-white/70">
                  <span>Active square: {currentSquare}</span>
                  <span>
                    Move {activeIndex + 1} / {career.moves.length}
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right column: Scroll-advancing career moves */}
          <div className="relative lg:col-span-8">
            {/* Vertical advancing track line */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-4 top-6 hidden w-0.5 bg-border sm:block"
            />

            <div className="space-y-8">
              {career.moves.map((move, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={move.id}
                    id={`move-${move.id}`}
                    data-move-index={idx}
                    ref={(el) => {
                      moveRefs.current[idx] = el;
                    }}
                    className={cn(
                      "relative scroll-mt-24 rounded-2xl border bg-white p-6 transition-all sm:ml-10 sm:p-8",
                      isActive
                        ? "border-cobalt shadow-md ring-1 ring-cobalt/15"
                        : "border-border shadow-sm"
                    )}
                  >
                    {/* Track node */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-[2.95rem] top-8 hidden h-4 w-4 rounded-full border-2 sm:block",
                        isActive
                          ? "border-cobalt bg-cobalt ring-4 ring-cobalt-soft"
                          : idx < activeIndex
                          ? "border-navy bg-navy"
                          : "border-border bg-white"
                      )}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant={isActive ? "default" : "soft"}
                          className="font-mono"
                        >
                          {move.notation} · {move.phase}
                        </Badge>
                        <span className="font-mono text-xs font-medium text-muted">
                          {move.period}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-muted">
                        {move.employmentType} · {move.location}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-navy">
                      {move.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-cobalt">
                      {move.organization}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">
                      {move.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                      {move.actions.map((action) => (
                        <li key={action} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                          />
                          <span className="leading-relaxed">{action}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 rounded-xl border border-cobalt/15 bg-cobalt-soft/70 p-4">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt-dark">
                        Result
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-navy">
                        {move.resultHeadline}
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        {move.resultDetail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
