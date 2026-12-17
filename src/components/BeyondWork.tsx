import { Compass, BookOpen, Sparkles } from "lucide-react";
import { portfolio } from "@content/portfolio";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function BeyondWork() {
  const { beyond } = portfolio;

  return (
    <section
      id="beyond"
      className="border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
            Off the Clock
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {beyond.heading}
          </h2>
          <p className="mt-3 text-base text-muted">{beyond.subheading}</p>
        </div>

        {/* Asymmetric editorial grid (no identical card rows) */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Chess rating spotlight */}
          <div className="rounded-2xl border border-navy/15 bg-navy p-7 text-white lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-navy">
              Chess.com Peak
            </p>
            <p className="mt-3 font-display text-5xl font-extrabold tracking-tight text-white">
              {beyond.chess.rating}
            </p>
            <p className="mt-1 font-display text-base font-bold text-signal-navy">
              {beyond.chess.label}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              {beyond.chess.detail}
            </p>
          </div>

          {/* Vipassana & Groww stacked */}
          <div className="grid gap-6 lg:col-span-7">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {beyond.vipassana.title}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
                  {beyond.vipassana.detail}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-signal">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  {beyond.groww.title}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-navy">
                  {beyond.groww.book}{" "}
                  <span className="font-sans text-sm font-normal text-muted">
                    by {beyond.groww.author}
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {beyond.groww.detail}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Travel content full-width band */}
          <Card className="lg:col-span-12">
            <CardContent className="p-6 sm:p-7">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    {beyond.travel.title} · {beyond.travel.handle}
                  </div>
                  <p className="mt-2 font-display text-xl font-extrabold text-navy">
                    {beyond.travel.stats}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {beyond.travel.detail}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                    15 Places Visited
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {beyond.travel.places.map((place) => (
                      <Badge key={place} variant="outline">
                        {place}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
