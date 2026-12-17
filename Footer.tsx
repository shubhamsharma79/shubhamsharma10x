import { portfolio } from "@content/portfolio";
import { BUILD_YEAR } from "@/lib/config";

export function Footer() {
  return (
    <footer className="border-t border-border bg-navy py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-white">
            {portfolio.person.name}
          </p>
          <p className="mt-0.5 text-xs text-white/70">
            {portfolio.person.role} · {portfolio.person.location}
          </p>
        </div>
        <p className="font-mono text-xs text-white/70">
          © {BUILD_YEAR} {portfolio.person.name}. Every move counts.
        </p>
      </div>
    </footer>
  );
}
