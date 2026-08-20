import { Link, createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Mascot, Wordmark } from "@/components/Mascot";
import { ScoreDial } from "@/components/flow/ScoreDial";
import { QUESTIONS, priorityQuestion } from "@/lib/questions";
import { findAccount } from "@/lib/social.functions";
import type { AccountLookup, Platform } from "@/lib/social.server";
import {
  CONFIDENCE_LABEL,
  buildDiagnostic,
  summarizeDiagnostic,
  type Answers,
} from "@/lib/diagnostic";

const TITLE = "Diagnostic VYR UP — Comprends ton compte en 5 minutes";
const DESC =
  "Cinq questions, ton @, et VYR UP construit ton Creator DNA, ton Growth Score et ta prochaine action.";

export const Route = createFileRoute("/start")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: StartFlow,
});

type Step =
  | { kind: "question"; i: number }
  | { kind: "platform" }
  | { kind: "handle" }
  | { kind: "found" }
  | { kind: "analysing" }
  | { kind: "result" };

const STAGES = [
  ["Analyse du profil", "On relit ce que dit ton profil."],
  ["Analyse du contenu", "On regarde ce qui est visible publiquement."],
  ["Identification de ta niche", "On situe ton positionnement."],
  ["Création de ton plan personnalisé", "On assemble ton diagnostic."],
] as const;

// Total on-screen time for the analysing step. Kept in the 6–12s range
// requested; if the real analysis (already fetched at this point) needs
// more, the screen is held until buildDiagnostic actually resolves.
const STAGE_MS = 1700;
const ANALYSIS_MS = STAGES.length * STAGE_MS;

function Shell({
  children,
  progress,
  onBack,
  analysis = false,
  question = false,
}: {
  children: React.ReactNode;
  progress: number;
  onBack?: (() => void) | undefined;
  analysis?: boolean;
  question?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <div className="sticky top-0 z-30 bg-background/85 backdrop-blur">
        <div className="relative flex h-16 w-full items-center px-5">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="text-gradient-warm text-sm transition-opacity hover:opacity-80"
            >
              ← Retour
            </button>
          ) : (
            <Link
              to="/"
              className="text-gradient-warm text-sm transition-opacity hover:opacity-80"
            >
              ← Accueil
            </Link>
          )}
          <Wordmark className="absolute left-1/2 scale-110 -translate-x-1/2 sm:scale-125" />
        </div>
        <div className="h-0.5 w-full bg-sand">
          <div
            className="h-full bg-[var(--gradient-warm)]"
            style={{ width: `${progress}%`, transition: "width 550ms var(--ease-organic)" }}
          />
        </div>
      </div>
      <main
        className={`relative mx-auto flex w-full flex-1 flex-col overflow-hidden bg-background px-5 ${
          analysis
            ? "max-w-none justify-start py-6 sm:py-8"
            : question
              ? "max-w-3xl justify-start py-8 sm:py-10"
              : "max-w-3xl justify-center py-12"
        }`}
      >
        {children}
      </main>
    </div>
  );
}

function OptionButton({
  label,
  sub,
  selected,
  onClick,
  delay,
  accentIndex,
}: {
  label: string;
  sub: string;
  selected: boolean;
  onClick: () => void;
  delay: number;
  accentIndex: number;
}) {
  const accent = [
    "border-l-clay/70",
    "border-l-moss/70",
    "border-l-sun/70",
  ][accentIndex % 3];

  return (
    <button
      onClick={onClick}
      aria-pressed={selected}
      className={`animate-rise flex h-[88px] w-full flex-col justify-center rounded-xl border border-border bg-card/70 px-5 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-card hover:shadow-[var(--shadow-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay sm:h-[80px] ${accent} ${
        selected ? "ring-2 ring-foreground/30" : ""
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="block text-base font-semibold leading-tight">{label}</span>
      <span className="mt-1 block text-sm leading-tight text-muted-foreground">{sub}</span>
    </button>
  );
}

function StartFlow() {
  const [step, setStep] = useState<Step>({ kind: "question", i: 0 });
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [platform, setPlatform] = useState<Platform>("tiktok");
  const [handle, setHandle] = useState("");
  const [lookup, setLookup] = useState<AccountLookup | null>(null);
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState(0);
  const [percent, setPercent] = useState(0);
  const find = useServerFn(findAccount);

  const progress = useMemo(() => {
    if (step.kind === "question") return (step.i / 9) * 100;
    return { platform: 60, handle: 70, found: 80, analysing: 90, result: 100 }[step.kind] ?? 0;
  }, [step]);

  const submitHandle = useCallback(async () => {
    if (!handle.trim()) return;
    setLoading(true);
    try {
      const res = await find({ data: { platform, handle } });
      setLookup(res);
      setStep({ kind: "analysing" });
    } catch {
      setLookup({
        status: "unavailable",
        platform,
        handle,
        reason: "La recherche a échoué côté serveur.",
      });
      setStep({ kind: "analysing" });
    } finally {
      setLoading(false);
    }
  }, [find, handle, platform]);

  useEffect(() => {
    if (step.kind !== "analysing") return;
    setStage(0);
    setPercent(0);

    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const elapsed = t - start;
      const p = Math.min(100, Math.round((elapsed / ANALYSIS_MS) * 100));
      setPercent(p);
      if (elapsed < ANALYSIS_MS) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const timers = STAGES.map((_, i) =>
      setTimeout(
        () => {
          setStage(i + 1);
          if (i === STAGES.length - 1) setTimeout(() => setStep({ kind: "result" }), 600);
        },
        STAGE_MS * (i + 1),
      ),
    );
    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
    };
  }, [step.kind]);

  // ---- questions
  if (step.kind === "question") {
    const q = step.i === 4 ? priorityQuestion(answers.blocker) : QUESTIONS[step.i]!;
    return (
      <Shell
        progress={progress}
        question
        onBack={step.i === 0 ? undefined : () => setStep({ kind: "question", i: step.i - 1 })}
      >
        <div className="mt-5 h-1 w-16 rounded-full bg-[var(--gradient-warm)]" />
        <div
          className={`mt-4 min-h-[128px] rounded-xl border border-border bg-card/70 px-5 py-3 sm:min-h-[104px] ${
            ["border-l-clay/70", "border-l-moss/70", "border-l-sun/70"][step.i % 3]
          }`}
        >
          <h1
            key={q.id}
            className="animate-pop min-h-[72px] max-w-2xl font-display text-2xl font-bold leading-tight sm:min-h-[64px] sm:text-3xl"
          >
            <QuestionTitle text={q.title} />
          </h1>
          <p className="mt-3 min-h-[48px] max-w-xl text-muted-foreground">{q.hint}</p>
        </div>
        <div className="mx-auto mt-8 grid w-full max-w-2xl gap-3">
          {q.options.map((o, i) => (
            <OptionButton
              key={o.value}
              label={o.label}
              sub={o.sub}
              delay={i * 60}
              accentIndex={i}
              selected={answers[q.id] === o.value}
              onClick={() => {
                setAnswers((a) => ({ ...a, [q.id]: o.value }));
                setTimeout(
                  () =>
                    setStep(
                      step.i === 4 ? { kind: "platform" } : { kind: "question", i: step.i + 1 },
                    ),
                  180,
                );
              }}
            />
          ))}
        </div>
      </Shell>
    );
  }

  // ---- platform
  if (step.kind === "platform") {
    return (
      <Shell progress={progress} onBack={() => setStep({ kind: "question", i: 4 })}>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl">Où postes-tu principalement ?</h1>
        <p className="mt-3 text-muted-foreground">
          Ce choix change réellement la suite : les indicateurs lus, le vocabulaire et les
          recommandations ne sont pas les mêmes.
        </p>
        <div className="mx-auto mt-10 grid w-full max-w-2xl gap-3">
          {(
            [
              [
                "tiktok",
                "TikTok",
                "Diffusion par le contenu. On regarde l'ouverture, le rythme, la reprise.",
              ],
              [
                "instagram",
                "Instagram",
                "Diffusion par le profil. On regarde la cohérence, la série, la conversion.",
              ],
            ] as const
          ).map(([value, label, sub], i) => (
            <button
              key={value}
              onClick={() => {
                setPlatform(value);
                setStep({ kind: "handle" });
              }}
              className={`animate-rise flex h-[88px] w-full flex-col justify-center rounded-xl border border-border bg-card/70 px-5 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-card hover:shadow-[var(--shadow-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay sm:h-[80px] ${
                ["border-l-clay/70", "border-l-moss/70"][i]
              }`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <span className="block text-base font-semibold leading-tight">{label}</span>
              <span className="mt-1 block text-sm leading-tight text-muted-foreground">{sub}</span>
            </button>
          ))}
        </div>
      </Shell>
    );
  }

  // ---- handle
  if (step.kind === "handle") {
    const isTk = platform === "tiktok";
    return (
      <Shell progress={progress} onBack={() => setStep({ kind: "platform" })}>
        <div key={platform} className="animate-pop mx-auto w-full max-w-xl text-center">
          <div className="mx-auto flex h-24 items-center justify-center font-display text-7xl text-gradient-warm">
            @
          </div>
          <p className="text-gradient-warm mt-7 text-xs uppercase tracking-[0.24em]">
            {isTk ? "TikTok" : "Instagram"}
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
            {isTk ? "Analyse ton TikTok" : "Analyse ton Instagram"}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            On va analyser ton compte {isTk ? "TikTok" : "Instagram"}.
          </p>
          <form
            className="mt-10"
            onSubmit={(e) => {
              e.preventDefault();
              void submitHandle();
            }}
          >
            <label htmlFor="handle" className="sr-only">
              Ton pseudo {isTk ? "TikTok" : "Instagram"}
            </label>
            <div className="rounded-2xl border border-clay/80 bg-[#09090d] p-px transition-colors focus-within:border-moss">
              <div className="flex h-[60px] items-center gap-3 rounded-[calc(1rem-1px)] px-5 text-left">
                <span className="font-display text-2xl text-gradient-warm">@</span>
                <input
                  id="handle"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value.replace(/\s/g, ""))}
                  placeholder="Ton nom d'utilisateur"
                  autoComplete="off"
                  maxLength={40}
                  className="w-full bg-transparent text-xl outline-none placeholder:text-muted-foreground/60"
                />
              </div>
            </div>
            {handle.trim() && (
              <span className="animate-pop mx-auto mt-5 block w-full max-w-md rounded-full bg-[linear-gradient(110deg,#f4ff75,#a8e063_52%,#43c98b)] p-px">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-12 w-full items-center justify-center rounded-[calc(999px-1px)] bg-[#09090d] px-6 font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14141c] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading
                    ? "Recherche en cours…"
                    : isTk
                      ? "Analyser mon TikTok"
                      : "Analyser mon Instagram"}
                </button>
              </span>
            )}
          </form>
        </div>
      </Shell>
    );
  }

  // ---- found / not found / unavailable
  if (step.kind === "found") {
    return (
      <Shell progress={progress} onBack={() => setStep({ kind: "handle" })}>
        {lookup?.status === "found" ? (
          <div className="animate-rise">
            <div className="surface-card flex flex-col gap-5 p-7 sm:flex-row sm:items-center">
              {lookup.avatarUrl ? (
                <img
                  src={lookup.avatarUrl}
                  alt={`Photo de profil de @${lookup.handle}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-20 w-20 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sand text-xs text-muted-foreground">
                  Pas d'avatar
                </div>
              )}
              <div className="min-w-0">
                <p className="font-display text-2xl">{lookup.displayName ?? `@${lookup.handle}`}</p>
                <p className="text-muted-foreground">@{lookup.handle}</p>
                {lookup.bio && <p className="mt-2 whitespace-pre-line text-sm">{lookup.bio}</p>}
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                  {lookup.followers !== null && (
                    <span>{lookup.followers.toLocaleString("fr-FR")} abonnés</span>
                  )}
                  {lookup.posts !== null && (
                    <span>{lookup.posts.toLocaleString("fr-FR")} publications</span>
                  )}
                  {lookup.totalLikes !== null && (
                    <span>{lookup.totalLikes.toLocaleString("fr-FR")} likes cumulés</span>
                  )}
                </div>
              </div>
            </div>
            <h1 className="mt-8 font-display text-3xl">C'est bien ton compte ?</h1>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={() => setStep({ kind: "analysing" })}
                className="rounded-full bg-ink px-6 py-3.5 font-medium text-ink-foreground transition-transform hover:-translate-y-0.5"
              >
                Oui, analyser
              </button>
              <button
                onClick={() => setStep({ kind: "handle" })}
                className="rounded-full border border-border px-6 py-3.5 transition-colors hover:bg-card"
              >
                Ce n'est pas mon compte
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-rise">
            <Mascot size={92} state={lookup?.status === "not_found" ? "error" : "alert"} />
            <h1 className="mt-6 font-display text-3xl">
              {lookup?.status === "not_found"
                ? "On n'a pas trouvé ce compte"
                : "Le profil public n'est pas lisible pour l'instant"}
            </h1>
            <p className="mt-3 max-w-lg text-muted-foreground">
              {lookup?.status === "unavailable"
                ? lookup.reason
                : "Vérifie l'orthographe du pseudo, ou essaie sans le @ et sans espace. Les comptes privés ne sont pas lisibles publiquement."}
            </p>
            <p className="mt-3 max-w-lg text-sm text-muted-foreground">
              VYR UP ne remplace jamais une donnée manquante par une estimation. Tu peux réessayer,
              ou continuer avec un diagnostic déclaratif construit uniquement sur tes réponses — il
              sera clairement identifié comme tel.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setStep({ kind: "handle" })}
                className="rounded-full bg-ink px-6 py-3.5 font-medium text-ink-foreground transition-transform hover:-translate-y-0.5"
              >
                Réessayer
              </button>
              <button
                onClick={() => setStep({ kind: "analysing" })}
                className="rounded-full border border-border px-6 py-3.5 transition-colors hover:bg-card"
              >
                Continuer sans les données du compte
              </button>
            </div>
          </div>
        )}
      </Shell>
    );
  }

  // ---- analysing
  if (step.kind === "analysing") {
    const r = 88;
    const c = 2 * Math.PI * r;
    return (
      <Shell progress={progress} analysis>
        <div
          aria-hidden="true"
          className="relative z-10 mx-auto mb-5 h-2 w-36 rounded-full bg-white sm:mb-7"
        />
        <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center">
          <p className="rounded-full border border-white/10 bg-white/[0.06] px-5 py-2 text-sm text-muted-foreground shadow-[0_10px_40px_-20px_oklch(0.7_0.2_310)]">
            <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-moss shadow-[0_0_12px_var(--moss)]" />
            Préparation de ton diagnostic
          </p>
          <h1 className="mt-6 font-display text-3xl sm:text-4xl">Analyse en cours</h1>
          <p className="mt-3 max-w-sm text-lg text-muted-foreground">
            Préparation de ton plan personnalisé
          </p>

          <div className="relative mt-6 h-52 w-52">
            <div
              className="absolute inset-5 animate-pulse rounded-full bg-[radial-gradient(circle,oklch(0.7_0.2_310_/_0.3),transparent_68%)] blur-xl"
              aria-hidden="true"
            />
            <svg
              viewBox="0 0 200 200"
              className="relative h-full w-full -rotate-90"
              aria-hidden="true"
            >
              <circle cx="100" cy="100" r={r} fill="none" stroke="white" strokeOpacity="0.1" strokeWidth="7" strokeDasharray="4 10" />
              <circle
                cx="100"
                cy="100"
                r={r}
                fill="none"
                stroke="url(#analysis-progress)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={c - (c * percent) / 100}
                style={{ transition: "stroke-dashoffset 240ms linear" }}
              />
              <defs>
                <linearGradient id="analysis-progress" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="oklch(0.75 0.2 310)" />
                  <stop offset="0.55" stopColor="oklch(0.7 0.19 260)" />
                  <stop offset="1" stopColor="var(--moss)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0">
              {lookup?.status === "found" && lookup.avatarUrl ? (
                <img
                  src={lookup.avatarUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="absolute left-1/2 top-6 h-28 w-28 -translate-x-1/2 rounded-full object-cover ring-2 ring-white/40"
                />
              ) : (
                <Mascot
                  size={96}
                  state={stage < 2 ? "analysing" : stage < 4 ? "thinking" : "discovery"}
                  float
                  className="absolute left-1/2 top-4 -translate-x-1/2"
                />
              )}
              <span className="absolute bottom-4 left-0 right-0 text-center font-display text-3xl font-semibold tabular-nums text-gradient-warm">
                {percent}%
              </span>
            </div>
          </div>
        </div>

        <ol className="relative z-10 mx-auto mt-4 w-full max-w-lg space-y-1 px-3 sm:px-5">
          {STAGES.map(([name, sub], i) => {
            const state = i < stage ? "done" : i === stage ? "active" : "todo";
            return (
              <li
                key={name}
                className="flex min-h-[52px] items-center gap-4 rounded-xl px-4 py-2 text-left"
                style={{
                  opacity: state === "todo" ? 0.4 : 1,
                  background: state === "active" ? "oklch(1 0 0 / 0.05)" : "transparent",
                  transition: "all 400ms var(--ease-organic)",
                }}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    state === "done"
                      ? "border-clay bg-clay"
                      : state === "active"
                        ? "border-clay"
                        : "border-border"
                  }`}
                >
                  {state === "done" && (
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                      <path
                        d="M2 6.2 5 9l5-6"
                        fill="none"
                        stroke="var(--ink-foreground)"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {state === "active" && (
                    <span className="h-2.5 w-2.5 animate-spin rounded-full border-2 border-clay border-t-transparent" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium leading-tight">{name}</span>
                  <span className="mt-1 block text-xs leading-tight text-muted-foreground sm:text-sm">{sub}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </Shell>
    );
  }

  return <SimpleResult answers={answers as Answers} platform={platform} lookup={lookup} />;
}

function QuestionTitle({ text }: { text: string }) {
  const words = text.split(" ");
  const splitAt = Math.max(1, words.length - 2);
  const lead = words.slice(0, splitAt).join(" ");
  const accent = words.slice(splitAt).join(" ");
  return (
    <>
      {lead}{" "}
      <span className="text-gradient-warm">{accent}</span>
    </>
  );
}

function Section({
  title,
  eyebrow,
  children,
  delay = 0,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <section
      className="animate-rise border-t border-border pt-10"
      style={{ animationDelay: `${delay}ms` }}
    >
      {eyebrow && <p className="text-xs uppercase tracking-[0.2em] text-clay">{eyebrow}</p>}
      <h2 className="mt-2 font-display text-2xl sm:text-3xl">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function SimpleBlock({
  index,
  eyebrow,
  children,
  delay = 0,
  highlight = false,
}: {
  index: string;
  eyebrow: string;
  children: React.ReactNode;
  delay?: number;
  highlight?: boolean;
}) {
  return (
    <div
      className={`animate-rise rounded-2xl border p-6 sm:p-7 ${
        highlight ? "border-clay/50 bg-clay/[0.07]" : "border-border bg-card"
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
        <span className="text-clay">{index}</span> {eyebrow}
      </p>
      <p className="mt-3 font-display text-xl leading-snug sm:text-2xl">{children}</p>
    </div>
  );
}

/**
 * The new, radically simpler diagnostic result: one score, one problem, one
 * opportunity, one action, one CTA. All values come straight out of the same
 * `buildDiagnostic` computation the detailed view uses — nothing invented.
 */
function SimpleResult({
  answers,
  platform,
  lookup,
}: {
  answers: Answers;
  platform: Platform;
  lookup: AccountLookup | null;
}) {
  const d = useMemo(() => buildDiagnostic(platform, answers, lookup), [platform, answers, lookup]);
  const s = useMemo(() => summarizeDiagnostic(d), [d]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-2xl items-center justify-between px-5">
          <Wordmark className="scale-90" />
          <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
            Diagnostic
          </span>
        </div>
      </div>

      <main className="mx-auto flex max-w-2xl flex-col px-5 pb-20 pt-12 sm:pt-16">
        <header className="animate-rise text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-clay">Ton diagnostic VYR UP</p>
          <h1 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
            {d.account
              ? `Voilà ce qu'on lit chez @${d.account.handle}`
              : "Voilà ce qu'on peut dire aujourd'hui"}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {d.scoreBasis === "mixed"
              ? "Croisé entre ton profil public et tes réponses."
              : "Diagnostic déclaratif : le profil public n'a pas pu être lu."}
          </p>
        </header>

        <section
          className="animate-rise mt-9 flex flex-col items-center gap-4 rounded-3xl border border-border bg-card p-8 text-center sm:p-10"
          style={{ animationDelay: "60ms" }}
        >
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span className="text-clay">①</span> Mon score
          </p>
          <ScoreDial value={s.score} />
          <p className="max-w-sm text-sm text-muted-foreground">{s.scoreNote}</p>
        </section>

        <div className="mt-4 grid gap-4">
          <SimpleBlock index="②" eyebrow="Mon principal problème" delay={110}>
            {s.problem}
          </SimpleBlock>
          <SimpleBlock index="③" eyebrow="Ma meilleure opportunité" delay={160}>
            {s.opportunity}
          </SimpleBlock>
          <SimpleBlock index="④" eyebrow="Ce que je dois faire maintenant" delay={210} highlight>
            {s.action}
          </SimpleBlock>
        </div>

        <div
          className="animate-rise mt-10 flex flex-col items-center gap-3 text-center"
          style={{ animationDelay: "260ms" }}
        >
          <Link
            to="/pricing"
            className="inline-flex items-center justify-center rounded-full bg-ink px-9 py-4 font-medium text-ink-foreground transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            Continuer
          </Link>
          <span className="text-xs text-muted-foreground">
            Ton diagnostic complet reste accessible ensuite depuis ton espace.
          </span>
        </div>
      </main>
    </div>
  );
}

/**
 * The previous, fully detailed diagnostic view. Kept as-is and fully
 * functional — it's no longer shown right after the analysis, but its data
 * (Growth Score breakdown, Creator DNA, Content Lab teasers, etc.) is exactly
 * what will power the upcoming premium pages, per the new simplified flow.
 */
export function DetailedResult({
  answers,
  platform,
  lookup,
}: {
  answers: Answers;
  platform: Platform;
  lookup: AccountLookup | null;
}) {
  const d = useMemo(() => buildDiagnostic(platform, answers, lookup), [platform, answers, lookup]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5">
          <Wordmark className="scale-90" />
          <Link to="/pricing" className="text-sm text-muted-foreground hover:text-foreground">
            Voir les offres
          </Link>
        </div>
      </div>

      <main className="mx-auto max-w-4xl space-y-12 px-5 pb-24 pt-12">
        <header className="animate-rise">
          <p className="text-xs uppercase tracking-[0.2em] text-clay">Diagnostic VYR UP</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">
            {d.account
              ? `Voilà ce qu'on lit chez @${d.account.handle}`
              : "Voilà ce qu'on peut dire aujourd'hui"}
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            {d.scoreBasis === "mixed"
              ? "Ce diagnostic croise les informations publiques de ton profil et tes réponses de cadrage."
              : "Le profil public n'a pas pu être lu : ce diagnostic est déclaratif, construit uniquement sur tes réponses."}
          </p>
        </header>

        <Section eyebrow="Data confidence" title="Ce que l'on sait, ce que l'on déduit" delay={80}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="surface-card p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Ce que l'on sait
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {(d.known.length ? d.known : ["Aucune donnée publique n'a pu être lue."]).map(
                  (k) => (
                    <li key={k}>— {k}</li>
                  ),
                )}
              </ul>
            </div>
            <div className="surface-card p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Ce que l'on déduit
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {(d.deduced.length
                  ? d.deduced
                  : ["Déductions limitées faute de données publiques."]
                ).map((k) => (
                  <li key={k}>— {k}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section eyebrow="Identité" title="Ton Creator DNA" delay={120}>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {d.dna.map((row, i) => (
              <div
                key={row.label}
                className="animate-rise bg-card p-5"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {row.label}
                </p>
                <p className="mt-1 font-display text-xl">{row.value}</p>
                <p className="mt-1 text-xs text-clay">
                  {row.source === "known" ? "Observé" : "Déduit"}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Growth Score" title="VYR UP Growth Score" delay={160}>
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
            {d.score !== null ? <ScoreDial value={d.score} /> : null}
            <div className="flex-1 space-y-3">
              {d.pillars.map((p) => (
                <div key={p.key}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-medium uppercase tracking-[0.12em]">{p.label}</span>
                    <span className="text-muted-foreground">
                      {p.value === null ? CONFIDENCE_LABEL[p.confidence] : `${p.value}/100`}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-sand">
                    <div
                      className="h-full rounded-full bg-clay"
                      style={{
                        width: `${p.value ?? 0}%`,
                        transition: "width 900ms var(--ease-organic)",
                      }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{p.note}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
            Le score est un indicateur produit, pas une vérité scientifique. Il est calculé sur les
            seuls piliers mesurables aujourd'hui ; ceux marqués « données insuffisantes » ne sont
            pas comptés.
          </p>
        </Section>

        <Section eyebrow="Stabilité" title="Creator Health & Growth Potential" delay={200}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="surface-card p-6">
              <p className="font-display text-xl">Creator Health</p>
              <p className="mt-3 font-display text-4xl">
                {d.health.value}
                <span className="text-base font-normal text-muted-foreground">/100</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{d.health.note}</p>
            </div>
            <div className="surface-card p-6">
              <p className="font-display text-xl">Growth Potential</p>
              <p className="mt-3 font-display text-3xl">{d.potential.level}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-clay">
                {CONFIDENCE_LABEL[d.potential.confidence]}
              </p>
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                {d.potential.factors.map((f) => (
                  <li key={f}>— {f}</li>
                ))}
                {d.potential.limits.map((f) => (
                  <li key={f}>— Limite : {f}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section eyebrow="Lecture" title="Avantages, freins, angles morts" delay={240}>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Ce qui te donne un avantage", d.strengths],
              ["Ce qui te freine", d.frictions],
              ["Ce que tu sous-exploites", d.underused],
              ["Ce qui pourrait changer la situation", d.swing],
            ].map(([title, items]) => (
              <div key={title as string} className="surface-card p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {title as string}
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {(items as string[]).map((it) => (
                    <li key={it}>— {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Priorité" title="Ton plus gros levier" delay={280}>
          <div className="rounded-2xl border border-transparent bg-ink p-7 text-ink-foreground">
            <p className="font-display text-2xl">{d.lever.title}</p>
            <p className="mt-3 text-ink-foreground/75">{d.lever.why}</p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm text-ink-foreground/70">
              <span>Impact : {d.lever.impact}</span>
              <span>Effort : {d.lever.effort}</span>
              <span>Source : {d.lever.proof}</span>
            </div>
          </div>
          <div className="surface-card mt-4 p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-clay">Next Best Action</p>
            <p className="mt-2 font-display text-xl">{d.nextAction.title}</p>
            <p className="mt-3 text-sm text-muted-foreground">{d.nextAction.why}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs">
              {[d.nextAction.priority, d.nextAction.impact, `Effort : ${d.nextAction.effort}`].map(
                (t) => (
                  <span key={t} className="rounded-full border border-border px-3 py-1">
                    {t}
                  </span>
                ),
              )}
            </div>
          </div>
        </Section>

        <Section eyebrow="Plan" title="Aujourd'hui, cette semaine, ce mois" delay={320}>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="surface-card p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Aujourd'hui
              </p>
              <p className="mt-3 text-sm">{d.plan.today}</p>
            </div>
            <div className="surface-card p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Cette semaine
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {d.plan.week.map((w) => (
                  <li key={w}>— {w}</li>
                ))}
              </ul>
            </div>
            <div className="surface-card p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Ce mois</p>
              <ul className="mt-3 space-y-2 text-sm">
                {d.plan.month.map((w) => (
                  <li key={w}>— {w}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section eyebrow="Ensuite" title="Ce que VYR UP fait après le diagnostic" delay={360}>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [
                "Content Lab",
                "Tu arrives avec un sujet, tu repars avec des angles, des accroches et un script.",
              ],
              [
                "Experiment Engine",
                "Une hypothèse écrite avant publication, une conclusion après. Plus d'intuition floue.",
              ],
              [
                "Growth Memory",
                "Chaque résultat enrichit ce que VYR UP sait de toi, et change les recommandations suivantes.",
              ],
              ["Opportunity Radar", "Pourquoi ce sujet, pourquoi maintenant, pourquoi pour toi."],
              [
                "Benchmark",
                "Ce que d'autres font autrement — pour t'en inspirer, pas pour les cloner.",
              ],
              [
                "Weekly Brief",
                "Ce qui a changé, ce qui a marché, ce qui baisse, ta prochaine priorité.",
              ],
            ].map(([t, s], i) => (
              <div
                key={t}
                className="animate-rise surface-card p-5"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <p className="font-display text-lg">{t}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">{s}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/pricing"
              className="rounded-full bg-ink px-6 py-3.5 font-medium text-ink-foreground transition-transform hover:-translate-y-0.5"
            >
              Voir les offres
            </Link>
            <span className="text-sm text-muted-foreground">
              Ton diagnostic reste consultable sur cette page tant que tu ne la quittes pas.
            </span>
          </div>
        </Section>
      </main>
    </div>
  );
}
