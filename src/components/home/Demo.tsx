import { Mascot } from "../Mascot";
import { Reveal } from "../Reveal";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

const STAGES = [
  { k: "Profil", v: "@studio.marin · 12,4k abonnés", note: "Bio lisible, mais promesse floue." },
  { k: "Contenu", v: "38 publications lues", note: "3 formats récurrents identifiés." },
  { k: "Analyse", v: "Schémas comparés", note: "Les hooks courts sur-performent." },
  { k: "Compréhension", v: "Creator DNA formé", note: "Pédagogue visuel, rythme lent." },
];

export function ProductDemo() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const active = Math.min(STAGES.length - 1, Math.floor(Math.max(0, progress - 0.15) * 7));

  return (
    <section ref={ref} className="relative px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="eyebrow">Démonstration d'interface</p>
          <h2 className="display-huge mt-4 max-w-3xl text-[clamp(2rem,4.6vw,3.4rem)]">
            Regarde VYR UP lire un compte, étape par étape.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <ol className="space-y-2">
            {STAGES.map((s, i) => (
              <li
                key={s.k}
                className="flex items-start gap-4 rounded-2xl border px-5 py-4 transition-all duration-500"
                style={{
                  borderColor:
                    i === active ? "oklch(0.72 0.16 48 / 0.5)" : "oklch(1 0 0 / 0.07)",
                  background: i === active ? "oklch(0.72 0.16 48 / 0.07)" : "transparent",
                  opacity: i <= active ? 1 : 0.35,
                }}
              >
                <span className="font-display text-sm text-clay">0{i + 1}</span>
                <span>
                  <span className="block font-display text-lg">{s.k}</span>
                  <span className="block text-sm text-muted-foreground">{s.note}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="night-card relative overflow-hidden p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="eyebrow">Aperçu produit — données fictives</span>
              <span className="flex gap-1.5">
                <i className="h-2 w-2 rounded-full bg-white/20" />
                <i className="h-2 w-2 rounded-full bg-white/20" />
                <i className="h-2 w-2 rounded-full bg-clay/70" />
              </span>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <Mascot size={62} state={active >= 4 ? "success" : "analysing"} />
              <div>
                <p className="font-display text-2xl">{STAGES[active]?.v}</p>
                <p className="text-sm text-muted-foreground">{STAGES[active]?.note}</p>
              </div>
            </div>

            <div className="mt-8 grid h-40 grid-cols-6 items-end gap-2 sm:gap-3">
              {[38, 52, 30, 74, 46, 88].map((h, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-clay/25 to-clay"
                    style={{
                      height: `${i <= active + 1 ? h * 1.1 : 6}px`,
                      transition: `height 700ms var(--ease-organic) ${i * 70}ms`,
                    }}
                  />
                  <span className="text-[10px] text-muted-foreground">v{i + 1}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export function Manifesto() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const fade = Math.min(1, Math.max(0, (progress - 0.4) * 3.4));

  return (
    <section ref={ref} className="relative overflow-hidden px-5 py-40">
      <div
        aria-hidden="true"
        className="glow-clay pointer-events-none absolute left-1/2 top-1/3 h-[560px] w-[560px] -translate-x-1/2 opacity-40"
      />
      <div className="relative mx-auto max-w-5xl text-center">
        <p
          className="display-huge text-[clamp(2.2rem,6.4vw,4.6rem)] text-muted-foreground"
          style={{
            opacity: 1 - fade,
            filter: `blur(${fade * 6}px)`,
            transform: `translateY(${-fade * 24}px)`,
          }}
        >
          Un tableau de statistiques te montre le passé.
        </p>
        <p
          className="display-huge mt-6 text-[clamp(2.4rem,7.2vw,5.4rem)]"
          style={{
            opacity: 0.25 + fade * 0.75,
            transform: `scale(${0.96 + fade * 0.04})`,
          }}
        >
          VYR UP te montre <span className="text-gradient-warm">la suite</span>.
        </p>

        <div className="mx-auto mt-16 flex max-w-2xl items-end justify-center gap-2">
          {[24, 40, 33, 58, 46, 70, 62, 86].map((h, i) => (
            <div
              key={i}
              className="w-full rounded-t-md"
              style={{
                height: `${h * (0.5 + fade * 0.9)}px`,
                background:
                  i > 4 ? "var(--gradient-warm)" : "oklch(1 0 0 / 0.1)",
                transition: "height 500ms var(--ease-organic)",
              }}
            />
          ))}
        </div>
        <div
          className="mx-auto mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 px-5 py-3"
          style={{ opacity: fade }}
        >
          <Mascot size={30} state="discovery" />
          <span className="text-sm text-muted-foreground">
            La donnée devient une décision.
          </span>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "01", k: "Tu te comprends", t: "On part de ton compte, pas d'un modèle générique." },
  { n: "02", k: "Tu te découvres", t: "Creator DNA : niche, style, formats, habitudes." },
  { n: "03", k: "Tu comprends ce qui marche", t: "Les schémas récurrents de tes contenus." },
  { n: "04", k: "Tu vois ce qui bloque", t: "Les freins nommés, sans détour." },
  { n: "05", k: "Tu sais quoi faire", t: "Une seule action, avec sa raison." },
  { n: "06", k: "Tu passes à l'action", t: "Angles, accroches, scripts, calendrier." },
  { n: "07", k: "Tu testes", t: "Une hypothèse, un test, une conclusion." },
  { n: "08", k: "Tu apprends", t: "VYR UP retient ce que tes résultats disent." },
  { n: "09", k: "Tu progresses", t: "Ton score devient une trajectoire." },
];

const MOODS = [
  "curious",
  "thinking",
  "analysing",
  "alert",
  "discovery",
  "idle",
  "analysing",
  "success",
  "celebrate",
] as const;

export function Method() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const idx = Math.min(8, Math.max(0, Math.round((progress - 0.12) * 11)));
  const step = STEPS[idx]!;

  return (
    <section ref={ref} className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="eyebrow">La méthode VYR UP</p>
          <h2 className="display-huge mt-4 text-[clamp(2rem,4.6vw,3.4rem)]">
            Neuf temps, une seule trajectoire.
          </h2>
        </Reveal>

        <div className="sticky top-24 mt-14 grid items-center gap-10 md:grid-cols-[1fr_1fr]">
          <div>
            <span
              key={step.n}
              className="display-huge block text-[clamp(5rem,17vw,11rem)] text-gradient-warm animate-rise"
            >
              {step.n}
            </span>
            <h3 key={step.k} className="animate-rise font-display text-3xl sm:text-4xl">
              {step.k}
            </h3>
            <p key={step.t} className="animate-rise mt-3 max-w-sm text-muted-foreground">
              {step.t}
            </p>
          </div>

          <div className="relative flex h-[320px] items-center justify-center">
            <div
              aria-hidden="true"
              className="glow-moss absolute inset-0 opacity-50"
              style={{ transform: `scale(${0.6 + idx * 0.05})` }}
            />
            <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path
                d="M10 170 C80 170 70 90 140 90 C210 90 200 30 310 24"
                fill="none"
                stroke="oklch(1 0 0 / 0.12)"
                strokeWidth="2"
              />
              <path
                d="M10 170 C80 170 70 90 140 90 C210 90 200 30 310 24"
                fill="none"
                stroke="var(--clay)"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - (idx + 1) / 9}
                style={{ transition: "stroke-dashoffset 600ms var(--ease-organic)" }}
              />
            </svg>
            <div
              className="relative z-10"
              style={{
                transform: `translate(${-110 + idx * 28}px, ${60 - idx * 16}px)`,
                transition: "transform 700ms var(--ease-organic)",
              }}
            >
              <Mascot size={92} state={MOODS[idx] ?? "idle"} float />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-2">
          {STEPS.map((s, i) => (
            <span
              key={s.n}
              className="rounded-full border px-3 py-1.5 text-xs transition-all duration-300"
              style={{
                borderColor: i <= idx ? "oklch(0.72 0.16 48 / 0.6)" : "oklch(1 0 0 / 0.08)",
                color: i <= idx ? "var(--foreground)" : "var(--muted-foreground)",
              }}
            >
              {s.n} · {s.k}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
