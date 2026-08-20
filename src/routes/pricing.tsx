import { Link, createFileRoute } from "@tanstack/react-router";
import { Footer, Nav } from "@/components/site/Nav";
import { Reveal } from "@/components/Reveal";

const TITLE = "Offres VYR UP — Comprendre, progresser, piloter";
const DESC =
  "Trois offres VYR UP : START pour comprendre ton compte, GROW pour transformer les insights en croissance, PRO pour piloter plusieurs comptes.";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  component: Pricing,
});

// Real monthly price → real per-day price (simple division, not a fabricated discount).
function perDay(priceLabel: string) {
  const n = Number(priceLabel.replace(/[^\d.,]/g, "").replace(",", "."));
  if (!Number.isFinite(n)) return null;
  return (n / 30).toFixed(2).replace(".", ",");
}

const PLANS = [
  {
    name: "START",
    tag: "Comprendre",
    promise: "Comprends enfin ce qui se passe sur ton compte.",
    price: "19 €",
    features: [
      "Analyse du compte",
      "Creator DNA",
      "Content DNA (base)",
      "Growth Score & Growth Potential",
      "Forces, freins, sous-exploité",
      "Next Best Action",
      "Objectifs & historique",
      "Dashboard",
      "Weekly Brief essentiel",
    ],
  },
  {
    name: "GROW",
    tag: "Progresser",
    promise: "Transforme tes insights en croissance.",
    price: "39 €",
    recommended: true,
    features: [
      "Tout START",
      "Video Lab & Video Score",
      "Content Lab : Idea, Hook, Angle, Script, CTA",
      "Content Calendar & Content Gap",
      "Opportunity Radar & Trend Fit",
      "Benchmark",
      "Experiment Engine & Growth Missions",
      "Growth Memory & Growth Journal",
      "Creator Coach & Smart Alerts",
      "Post-Mortem & Winning Recipe",
      "Rapports avancés, export PDF",
    ],
  },
  {
    name: "PRO",
    tag: "Piloter",
    promise: "Gère une activité créateur comme un professionnel.",
    price: "99 €",
    features: [
      "Tout GROW",
      "Multi-comptes & espaces clients",
      "Agency Workspace",
      "Dashboard consolidé & comparaison",
      "Report Builder & rapports clients",
      "Client View",
      "Historique avancé",
      "Objectifs multiples",
      "Intelligence concurrentielle avancée",
      "Exports professionnels",
    ],
  },
];

const FAQ = [
  [
    "Pourquoi VYR UP ?",
    "Parce qu'un tableau de bord décrit le passé. VYR UP relie ce qui est lisible sur ton compte à une seule action utile maintenant, puis retient si elle a marché.",
  ],
  [
    "Comment fonctionne l'analyse ?",
    "Cinq questions de cadrage, puis la lecture des informations publiques de ton profil. Les deux sont croisées pour produire ton Creator DNA, ton score et ton plan.",
  ],
  [
    "Quelles données utilisez-vous ?",
    "Uniquement des informations publiques accessibles sur ton profil, plus tes propres réponses. Rien d'autre n'est collecté.",
  ],
  [
    "Dois-je donner mon mot de passe ?",
    "Jamais. VYR UP ne demande aucun mot de passe de réseau social, à aucune étape.",
  ],
  [
    "Pourquoi certaines données peuvent être indisponibles ?",
    "Les plateformes limitent l'accès public à certaines informations. Dans ce cas VYR UP affiche la limite au lieu d'estimer une valeur.",
  ],
  [
    "Que contient chaque plan ?",
    "START pour comprendre, GROW pour produire et tester, PRO pour piloter plusieurs comptes. Le détail est listé sur cette page.",
  ],
  [
    "Comment résilier ?",
    "Depuis ton espace, en deux clics, à tout moment. L'accès reste actif jusqu'à la fin de la période déjà payée.",
  ],
  [
    "Que se passe-t-il si le paiement échoue ?",
    "Ton espace passe en lecture seule, tes données sont conservées, et tu peux mettre à jour ton moyen de paiement pour tout réactiver.",
  ],
  [
    "Mes données sont-elles conservées ?",
    "Oui, tant que ton compte existe, pour que la mémoire de croissance fonctionne. La suppression du compte supprime les analyses associées.",
  ],
];

function Pricing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="mx-auto max-w-6xl px-5 py-16">
        <h1 className="max-w-2xl font-display text-4xl sm:text-5xl">
          Trois façons d'utiliser VYR UP.
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Abonnement mensuel, renouvelé automatiquement, résiliable à tout moment depuis ton espace.
          Pas d'essai gratuit : le diagnostic initial te montre déjà la valeur avant tout paiement.
        </p>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <article
                className={`relative flex h-full flex-col rounded-2xl border p-7 transition-transform duration-300 ${
                  p.recommended
                    ? "border-clay/50 bg-ink text-ink-foreground shadow-[var(--shadow-lift)] lg:-mt-6 lg:pb-12"
                    : "border-border/70 bg-card hover:-translate-y-1"
                }`}
              >
                {p.recommended && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-clay px-4 py-1 text-xs font-medium uppercase tracking-[0.14em] text-clay-foreground shadow-[var(--shadow-soft)]">
                    Plus populaire
                  </span>
                )}
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-2xl">{p.name}</h2>
                  <span
                    className={`text-xs uppercase tracking-[0.16em] ${p.recommended ? "text-sun" : "text-muted-foreground"}`}
                  >
                    {p.tag}
                  </span>
                </div>
                <p
                  className={`mt-3 text-sm ${p.recommended ? "text-ink-foreground/75" : "text-muted-foreground"}`}
                >
                  {p.promise}
                </p>
                <div className="mt-6">
                  <p className="font-display text-4xl">
                    {p.price}
                    <span className="text-base font-normal opacity-70"> / mois</span>
                  </p>
                  {perDay(p.price) && (
                    <p
                      className={`mt-1 text-xs ${p.recommended ? "text-ink-foreground/60" : "text-muted-foreground"}`}
                    >
                      Soit environ {perDay(p.price)} € / jour
                    </p>
                  )}
                </div>
                <div
                  className={`mt-6 h-px w-full ${p.recommended ? "bg-ink-foreground/15" : "bg-border"}`}
                />
                <ul className="mt-6 space-y-2.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className={p.recommended ? "text-sun" : "text-clay"}>—</span>
                      <span className={p.recommended ? "text-ink-foreground/85" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/start"
                  className={`mt-8 inline-flex justify-center rounded-full px-5 py-3.5 font-medium transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
                    p.recommended
                      ? "bg-background text-foreground"
                      : "border border-ink text-foreground"
                  }`}
                >
                  Continuer
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <span aria-hidden="true">🔒</span>
          <span>
            Paiement sécurisé. Le paiement n'est pas encore activé sur cet environnement : le bouton
            mène au diagnostic, aucun débit n'est possible tant que l'intégration n'est pas
            branchée.
          </span>
        </div>

        <section className="mt-24">
          <h2 className="font-display text-3xl">Questions fréquentes</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="cursor-pointer list-none font-medium marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {q}
                    <span className="text-clay transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
