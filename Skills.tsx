"use client";

import * as React from "react";
import { portfolio } from "@content/portfolio";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function Skills() {
  const { skills } = portfolio;
  const [selectedGroup, setSelectedGroup] = React.useState<string>("all");

  const maxCount = Math.max(...skills.groups.map((g) => g.skills.length));
  const visibleGroups =
    selectedGroup === "all"
      ? skills.groups
      : skills.groups.filter((g) => g.id === selectedGroup);

  return (
    <section
      id="skills"
      className="border-b border-border bg-background-alt py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
            Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            {skills.heading}
          </h2>
          <p className="mt-3 text-base text-muted">{skills.subheading}</p>
        </div>

        {/* Interactive group filter */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter skills by discipline"
        >
          <button
            type="button"
            onClick={() => setSelectedGroup("all")}
            className={cn(
              "rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors",
              selectedGroup === "all"
                ? "border-navy bg-navy text-white"
                : "border-border bg-white text-foreground hover:border-navy/40"
            )}
          >
            All Disciplines (32)
          </button>
          {skills.groups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroup(group.id)}
              className={cn(
                "rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors",
                selectedGroup === group.id
                  ? "border-cobalt bg-cobalt text-white"
                  : "border-border bg-white text-foreground hover:border-cobalt/50"
              )}
            >
              {group.shortLabel} ({group.skills.length})
            </button>
          ))}
        </div>

        {/* Visual capability rows with proportional strength meter */}
        <div className="mt-8 space-y-4">
          {visibleGroups.map((group) => {
            const pct = Math.round((group.skills.length / maxCount) * 100);
            return (
              <div
                key={group.id}
                className="rounded-2xl border border-border bg-white p-6 shadow-sm"
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-navy">
                        {group.name}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-cobalt">
                        {group.skills.length} skills
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-3 h-2 w-full overflow-hidden rounded-full bg-background-alt"
                    >
                      <div
                        className="h-full rounded-full bg-cobalt transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 lg:col-span-8">
                    {group.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="border-border bg-background-alt/60 px-3 py-1.5 text-xs font-medium text-foreground"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
