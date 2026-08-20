import { Link } from "@tanstack/react-router";
import { Wordmark } from "../Mascot";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <Link to="/" aria-label="VYR UP, accueil">
          <Wordmark />
        </Link>
        <nav className="flex items-center gap-1 text-sm sm:gap-4">
          <Link
            to="/pricing"
            className="hidden rounded-full px-3 py-2 text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            Offres
          </Link>
          <Link
            to="/start"
            className="rounded-full bg-ink px-4 py-2 font-medium text-ink-foreground transition-transform duration-200 hover:-translate-y-0.5"
          >
            Commencer mon diagnostic
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 px-5 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Wordmark />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Le système de croissance qui apprend ce qui fonctionne pour toi, et te dit quoi faire
            ensuite.
          </p>
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <Link to="/pricing" className="hover:text-foreground">
            Offres
          </Link>
          <Link to="/start" className="hover:text-foreground">
            Diagnostic
          </Link>
        </div>
      </div>
    </footer>
  );
}