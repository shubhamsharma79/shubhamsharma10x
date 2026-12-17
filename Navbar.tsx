"use client";

import * as React from "react";
import { Menu, X, Download } from "lucide-react";
import { portfolio } from "@content/portfolio";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-navy"
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 grid-cols-2 grid-rows-2 overflow-hidden rounded border border-navy/15"
          >
            <span className="bg-navy" />
            <span className="bg-cobalt" />
            <span className="bg-cobalt-soft" />
            <span className="bg-navy" />
          </span>
          <span>{portfolio.person.name}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {portfolio.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-background-alt hover:text-navy"
            >
              {item.label}
            </a>
          ))}
          <a
            href={portfolio.person.resumePath}
            download={portfolio.person.resumeFilename}
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "ml-2"
            )}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-navy md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-white px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {portfolio.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-background-alt"
              >
                {item.label}
              </a>
            ))}
            <a
              href={portfolio.person.resumePath}
              download={portfolio.person.resumeFilename}
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ variant: "default" }), "mt-2 w-full")}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
