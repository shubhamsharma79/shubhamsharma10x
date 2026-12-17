"use client";

import { portfolio } from "@content/portfolio";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function Results() {
  const { results } = portfolio;
  const fyFeatured = results.fy2627Metrics.slice(0, 2);
  const fySupporting = results.fy2627Metrics.slice(2);
  const cumFeatured = results.cumulativeMetrics.slice(0, 2);
  const cumSupporting = results.cumulativeMetrics.slice(2);

  return (
    <section
      id="results"
      className="border-b border-border bg-background-alt py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
            Scoreboard
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {results.heading}
          </h2>
          <p className="mt-3 text-base text-muted">{results.subheading}</p>
        </div>

        <Tabs defaultValue="fy2627" className="mt-8">
          <TabsList aria-label="Results period switcher">
            <TabsTrigger value="fy2627">
              FY 2026–27 Work Report (Apr–Dec 2026)
            </TabsTrigger>
            <TabsTrigger value="cumulative">
              Cumulative Career Benchmarks
            </TabsTrigger>
          </TabsList>

          {/* FY 2026–27 Defence Business Unit Performance */}
          <TabsContent value="fy2627">
            <p className="mb-6 max-w-3xl text-sm text-muted">
              {results.fy2627Note}
            </p>

            {/* Asymmetric lead band: 2 bold navy anchor figures */}
            <div className="grid gap-5 lg:grid-cols-12">
              {fyFeatured.map((item, idx) => (
                <div
                  key={item.id}
                  className={`rounded-2xl bg-navy p-7 text-white shadow-md ${
                    idx === 0 ? "lg:col-span-7" : "lg:col-span-5"
                  }`}
                >
                  <Badge variant="navy" className="font-mono uppercase">
                    {item.category}
                  </Badge>
                  <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                    {item.figure}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold text-sky-navy">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Supporting FY 2026–27 figures: editorial 2-column split */}
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {fySupporting.map((item) => (
                <Card
                  key={item.id}
                  className="border-border bg-white transition-colors hover:border-cobalt/40"
                >
                  <CardContent className="p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                        {item.category}
                      </span>
                      <span className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
                        {item.figure}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Cumulative Career Benchmarks */}
          <TabsContent value="cumulative">
            <p className="mb-6 max-w-3xl text-sm text-muted">
              {results.cumulativeNote}
            </p>

            <div className="grid gap-5 lg:grid-cols-12">
              {cumFeatured.map((item, idx) => (
                <div
                  key={item.id}
                  className={`rounded-2xl bg-navy p-7 text-white shadow-md ${
                    idx === 0 ? "lg:col-span-7" : "lg:col-span-5"
                  }`}
                >
                  <Badge variant="navy" className="font-mono uppercase">
                    {item.verb}
                  </Badge>
                  <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                    {item.figure}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold text-sky-navy">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {item.context}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {cumSupporting.map((item) => (
                <Card
                  key={item.id}
                  className="border-border bg-white transition-colors hover:border-cobalt/40"
                >
                  <CardContent className="p-6">
                    <Badge variant="soft" className="font-mono uppercase">
                      {item.verb}
                    </Badge>
                    <p className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy">
                      {item.figure}
                    </p>
                    <h3 className="mt-2 font-display text-sm font-bold text-foreground">
                      {item.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.context}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
