import { Link } from "@tanstack/react-router";
import { Mascot } from "../Mascot";
import { useSiteLanguage, type SiteLanguage } from "@/lib/site-language";

export function NightNav() {
  const { t } = useSiteLanguage();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#09090d]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between px-5">
        <Link to="/" aria-label="VYR UP, accueil" className="inline-flex items-center gap-3">
          <Mascot size={36} state="idle" />
          <span className="leading-none">
            <span className="block font-display text-xl font-semibold tracking-tight text-foreground">
              VYR<span className="text-gradient-warm"> UP</span>
            </span>
            <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Creator growth studio
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 text-sm sm:gap-5">
          <a
            href="/#fonctionnalites"
            className="hidden rounded-full px-3 py-2 text-muted-foreground transition-colors hover:text-foreground md:block"
          >
            {t("features")}
          </a>
          <a
            href="/#comment-ca-marche"
            className="hidden rounded-full px-3 py-2 text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            {t("how")}
          </a>
        </nav>
      </div>
    </header>
  );
}

export function NightFooter() {
  const { language, setLanguage, t } = useSiteLanguage();
  const languages: Array<[SiteLanguage, string]> = [["fr", t("french")], ["en", t("english")], ["es", t("spanish")], ["de", t("german")]];
  return (
    <footer className="border-t border-white/[0.08] bg-card px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Link to="/" aria-label="VYR UP, accueil" className="inline-flex items-center gap-3">
              <Mascot size={42} state="idle" />
              <span className="font-display text-2xl font-semibold tracking-tight">
                VYR<span className="text-gradient-warm"> UP</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t("footerDescription")}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground" aria-label="Pied de page">
            <Link to="/privacy" className="transition-colors hover:text-foreground">
              {t("privacy")}
            </Link>
            <Link to="/terms" className="transition-colors hover:text-foreground">
              {t("terms")}
            </Link>
            <a href="mailto:support@vyrup.app" className="transition-colors hover:text-foreground">
              {t("contact")}
            </a>
          </nav>
        </div>

        <div className="mt-12 border-t border-white/[0.08] pt-7">
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
            {languages.map(([code, label]) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                className={`rounded-full px-4 py-2 transition-colors ${language === code ? "bg-clay font-medium text-clay-foreground" : "hover:text-foreground"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} VYR UP. {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
