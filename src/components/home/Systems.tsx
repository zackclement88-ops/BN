import { Link } from "@tanstack/react-router";
import { BarChart3, Bell, Hash, Lightbulb, Repeat2, Share2 } from "lucide-react";
import { Mascot } from "../Mascot";
import { Reveal } from "../Reveal";
import { useInView } from "@/hooks/use-scroll-progress";
import { useSiteLanguage } from "@/lib/site-language";

const LAB = [
  { k: "Idea", v: "« Pourquoi tes plans larges tuent ta rétention »" },
  { k: "Hook", v: "« Arrête de filmer comme ça. »" },
  { k: "Angle", v: "Démonstration avant / après en 15 s" },
  { k: "Script", v: "3 blocs : problème, preuve, promesse" },
  { k: "Publication", v: "Jeudi 19h · format vertical court" },
];

export function ContentLab() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  return (
    <section ref={ref} className="px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="eyebrow">Content Lab</p>
          <h2 className="display-huge mt-4 max-w-2xl text-[clamp(2rem,4.6vw,3.4rem)]">
            VYR UP n'analyse pas seulement l'existant. Il aide à créer la suite.
          </h2>
        </Reveal>
        <div className="mt-14 flex flex-col gap-3 lg:flex-row lg:items-stretch">
          {LAB.map((l, i) => (
            <div
              key={l.k}
              className="night-card flex-1 p-6"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(24px)",
                transition: `all 650ms var(--ease-organic) ${i * 140}ms`,
              }}
            >
              <span className="eyebrow text-clay">{l.k}</span>
              <p className="mt-3 font-display text-lg leading-snug">{l.v}</p>
              <div
                className="mt-6 h-1 rounded-full"
                style={{
                  background: "var(--gradient-warm)",
                  width: inView ? `${30 + i * 16}%` : "0%",
                  transition: `width 800ms var(--ease-organic) ${200 + i * 140}ms`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const EXP = [
  { k: "Hypothèse", v: "Un hook direct améliore la rétention 3 s." },
  { k: "Test", v: "3 vidéos, même sujet, accroches différentes." },
  { k: "Résultat", v: "+18 % de vues complètes sur la variante B." },
  { k: "Apprentissage", v: "Promesse explicite > mise en contexte." },
];

export function ExperimentEngine() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <section ref={ref} className="border-y border-white/[0.07] px-5 py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <p className="eyebrow">Experiment Engine</p>
          <h2 className="display-huge mt-4 text-[clamp(2rem,4.6vw,3.4rem)]">
            Un atelier, pas un laboratoire froid.
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            Chaque semaine, une idée testable. Chaque test devient une conclusion que tu gardes.
          </p>
          <div className="mt-8 inline-flex items-center gap-3">
            <Mascot size={54} state="thinking" float />
            <span className="text-sm text-muted-foreground">
              L'apprentissage rejoint la Growth Memory.
            </span>
          </div>
        </div>
        <ol className="relative space-y-4 pl-8">
          <span
            aria-hidden="true"
            className="absolute left-2 top-2 w-px bg-white/10"
            style={{
              height: inView ? "calc(100% - 1rem)" : "0%",
              transition: "height 1200ms var(--ease-organic)",
            }}
          />
          {EXP.map((e, i) => (
            <li
              key={e.k}
              className="relative"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(16px)",
                transition: `all 600ms var(--ease-organic) ${i * 200}ms`,
              }}
            >
              <span className="absolute -left-[1.6rem] top-2 h-3 w-3 rounded-full bg-clay" />
              <p className="font-display text-xl">{e.k}</p>
              <p className="text-sm text-muted-foreground">{e.v}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const WEEKS = [
  { k: "Semaine 1", v: "Observation", t: "VYR UP lit ton compte et pose une base." },
  { k: "Semaine 2", v: "Test", t: "Une hypothèse est mise à l'épreuve." },
  { k: "Semaine 3", v: "Apprentissage", t: "Le résultat devient une règle qui t'appartient." },
  { k: "Semaine 4", v: "Recommandation améliorée", t: "L'action suivante est plus juste." },
];

export function GrowthMemory() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  return (
    <section ref={ref} className="px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">Growth Memory</p>
        <h2 className="display-huge mt-4 max-w-3xl text-[clamp(2rem,5vw,3.8rem)]">
          Plus tu utilises VYR UP, plus VYR UP comprend ce qui fonctionne pour toi.
        </h2>
        <div className="mt-14 grid gap-4 md:grid-cols-4">
          {WEEKS.map((w, i) => (
            <div
              key={w.k}
              className="night-card p-6"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? `translateY(${-i * 10}px)` : "translateY(24px)",
                transition: `all 700ms var(--ease-organic) ${i * 150}ms`,
              }}
            >
              <span className="eyebrow">{w.k}</span>
              <p className="mt-3 font-display text-xl text-clay">{w.v}</p>
              <p className="mt-2 text-sm text-muted-foreground">{w.t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { icon: BarChart3, k: "Analyse TikTok", v: "Scanne ton profil et identifie tes forces, faiblesses et opportunités de croissance." },
  { icon: Lightbulb, k: "Idées Virales & Scripts", v: "Génère des idées personnalisées et des scripts prêts à tourner avec une structure virale intégrée." },
  { icon: Bell, k: "Notifications Intelligentes", v: "Reçois une notification quand ton audience est la plus active pour maximiser ta portée." },
  { icon: Repeat2, k: "Analyse Virale", v: "Analyse les vidéos virales et adapte-les à ton profil automatiquement." },
  { icon: Share2, k: "Repost Multi-Plateformes", v: "Adapte tes meilleurs contenus pour TikTok, Instagram et YouTube sans effort." },
  { icon: Hash, k: "Hashtags Optimisés", v: "Obtiens les meilleurs hashtags pour ta niche basés sur les données de performance." },
];

export function Features() {
  const { t } = useSiteLanguage();
  const features = [
    [BarChart3, t("feature1Title"), t("feature1Text")],
    [Lightbulb, t("feature2Title"), t("feature2Text")],
    [Bell, t("feature3Title"), t("feature3Text")],
    [Repeat2, t("feature4Title"), t("feature4Text")],
    [Share2, t("feature5Title"), t("feature5Text")],
    [Hash, t("feature6Title"), t("feature6Text")],
  ] as const;
  return (
    <section id="fonctionnalites" className="border-y border-white/[0.07] px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="display-huge mt-4 text-[clamp(2.4rem,6vw,4.4rem)]">
            {t("featuresTitle")} <span className="text-gradient-warm">{t("featuresGradient")}</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, title, text], i) => (
            <Reveal key={title} delay={(i % 2) * 90}>
              <article className="night-card relative h-full overflow-hidden p-7">
                <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-clay">
                  <Icon size={27} strokeWidth={2.5} />
                </div>
                <h3 className="relative font-display text-2xl">{title}</h3>
                <p className="relative mt-3 text-base leading-relaxed text-muted-foreground">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  const steps = ["5 questions", "Ton @", "Diagnostic", "Plan personnalisé"];
  return (
    <section className="px-5 py-28">
      <div className="mx-auto max-w-5xl text-center">
        <p className="eyebrow">Le parcours</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {steps.map((s, i) => (
            <Reveal key={s} delay={i * 110}>
              <span className="inline-flex items-center gap-3">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 font-display text-lg">
                  {s}
                </span>
                {i < steps.length - 1 && <span className="text-clay">→</span>}
              </span>
            </Reveal>
          ))}
        </div>
        <Link
          to="/start"
          className="group mt-12 inline-flex items-center gap-2.5 rounded-full bg-foreground px-7 py-4 font-medium text-background transition-transform duration-200 hover:-translate-y-0.5"
        >
          Commencer mon diagnostic
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </section>
  );
}

export function PricingCta() {
  const { t } = useSiteLanguage();
  return (
    <section className="px-5 pb-32">
      <Reveal className="relative mx-auto max-w-5xl px-6 py-20 text-center">
        <div className="relative">
          <Mascot size={88} state="celebrate" className="mx-auto" />
          <h2 className="display-huge mt-8 text-[clamp(2.2rem,6vw,4rem)]">
            {t("ctaLead")} <span className="text-gradient-warm">{t("ctaGradient")}</span> {t("ctaEnd")}
          </h2>
          <span className="mt-10 inline-flex rounded-full bg-[linear-gradient(110deg,#f4ff75,#a8e063_52%,#43c98b)] p-px shadow-[0_0_24px_-12px_rgba(174,236,99,0.8)]">
            <Link
              to="/start"
              className="group inline-flex items-center gap-2 rounded-full bg-[#09090d] px-7 py-4 text-base font-medium text-foreground transition-colors hover:bg-[#14141c]"
            >
              {t("ctaButton")}
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </span>
        </div>
      </Reveal>
    </section>
  );
}
