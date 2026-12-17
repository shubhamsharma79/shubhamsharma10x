import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <p className="font-mono text-sm font-semibold uppercase tracking-widest text-cobalt">
        404 · Off the Board
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base text-muted">
        The link you followed doesn’t match a square on this site. Head back to
        the main portfolio.
      </p>
      <Link href="/" className={`${buttonVariants({ variant: "default" })} mt-8`}>
        Back to Portfolio
      </Link>
    </div>
  );
}
