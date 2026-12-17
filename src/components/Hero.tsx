"use client";

import * as React from "react";
import Image from "next/image";
import { Download, ArrowDownRight, MapPin } from "lucide-react";
import { portfolio } from "@content/portfolio";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  const [photoStage, setPhotoStage] = React.useState<
    "local" | "github" | "monogram"
  >("local");

  const currentSrc =
    photoStage === "local"
      ? portfolio.person.primaryPhoto
      : portfolio.person.fallbackPhoto;

  const handleImageError = () => {
    setPhotoStage((prev) => (prev === "local" ? "github" : "monogram"));
  };

  return (
    <section
      id="top"
      className="board-grid-subtle relative overflow-hidden border-b border-border bg-background"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Identity & Value */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="soft" className="font-mono uppercase tracking-wider">
                Every move counts
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                <MapPin className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                {portfolio.person.location}
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl lg:text-6xl">
              {portfolio.person.name}
            </h1>

            <p className="mt-3 font-display text-xl font-bold text-cobalt sm:text-2xl">
              {portfolio.person.role}
            </p>

            <p className="mt-2 text-sm font-medium text-muted">
              {portfolio.person.organization} · {portfolio.person.experience} experience
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground sm:text-lg">
              {portfolio.person.oneLineValue}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={portfolio.person.resumePath}
                download={portfolio.person.resumeFilename}
                className={cn(buttonVariants({ variant: "default", size: "lg" }))}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume (PDF)
              </a>
              <a
                href="#results"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                See Verified Results
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Profile Photo with automatic local -> GitHub -> monogram fallback */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl bg-navy"
              />
              <div className="relative overflow-hidden rounded-2xl border-2 border-navy bg-background-alt shadow-lg">
                <div className="flex items-center justify-between border-b border-border bg-white px-4 py-2.5 font-mono text-xs text-muted">
                  <span className="font-semibold text-navy">
                    MOVE 03 · MIDDLEGAME
                  </span>
                  <span className="text-cobalt">DBU · AHMEDABAD</span>
                </div>

                <div className="relative aspect-[4/4.6] w-full bg-navy">
                  {photoStage !== "monogram" ? (
                    <Image
                      fill
                      priority
                      src={currentSrc}
                      alt={`${portfolio.person.name} — ${portfolio.person.role}`}
                      onError={handleImageError}
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-navy text-white">
                      <span className="font-display text-6xl font-extrabold tracking-tight text-white">
                        {portfolio.person.initials}
                      </span>
                      <span className="mt-2 font-mono text-xs uppercase tracking-widest text-sky-navy">
                        {portfolio.person.name}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
