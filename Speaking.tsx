import { Mic } from "lucide-react";
import { portfolio } from "@content/portfolio";
import { Badge } from "@/components/ui/badge";

export function Speaking() {
  const { speaking } = portfolio;

  return (
    <section
      id="speaking"
      className="board-grid-navy border-b border-navy-surface bg-navy py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-sky-navy">
              <Mic className="h-4 w-4 text-signal-navy" aria-hidden="true" />
              {speaking.heading}
            </div>
            <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              1,000+
            </p>
            <p className="mt-2 font-display text-lg font-bold text-sky-navy">
              {speaking.headline}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-white/85 sm:text-lg">
              {speaking.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {speaking.topics.map((topic) => (
                <Badge
                  key={topic}
                  variant="navy"
                  className="px-3.5 py-1.5 text-sm font-medium text-white"
                >
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
