import { useEffect, useState } from "react";
import { Mascot } from "../Mascot";

const SIGNALS = [
  { label: "Profil", x: -46, y: -34, d: 0 },
  { label: "Contenus", x: 42, y: -42, d: 140 },
  { label: "Vidéos", x: -56, y: 18, d: 280 },
  { label: "Engagement", x: 52, y: 12, d: 420 },
  { label: "Objectifs", x: -30, y: 48, d: 560 },
  { label: "Signaux", x: 34, y: 52, d: 700 },
  { label: "Opportunités", x: 0, y: -60, d: 840 },
];

const OUTPUTS = [
  { title: "Creator DNA", sub: "Qui tu es en tant que créateur" },
  { title: "Growth Score", sub: "Où tu en es, et pourquoi" },
  { title: "Next Best Action", sub: "Ce que tu fais maintenant" },
];

export function HeroScene() {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1600);
    const t2 = setTimeout(() => setPhase(2), 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="relative mx-auto flex h-[420px] w-full max-w-md items-center justify-center sm:h-[460px]">
      <div
        className="absolute inset-0 grain-bg rounded-[2.5rem] opacity-80"
        style={{ transition: "opacity 900ms var(--ease-organic)" }}
        aria-hidden="true"
      />

      <div
        className="relative z-10"
        style={{
          transform: phase === 2 ? "translateY(-118px) scale(0.72)" : "none",
          transition: "transform 1100ms var(--ease-organic)",
        }}
      >
        <Mascot
          size={132}
          float={phase < 2}
          state={phase === 0 ? "curious" : phase === 1 ? "analysing" : "discovery"}
        />
      </div>

      {SIGNALS.map((s) => (
        <span
          key={s.label}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground shadow-[var(--shadow-soft)]"
          style={{
            opacity: phase === 0 ? 0 : phase === 1 ? 1 : 0,
            transform:
              phase === 1
                ? `translate(${s.x * 2.4}px, ${s.y * 2.1}px)`
                : `translate(${s.x * 0.2}px, ${s.y * 0.2}px) scale(0.7)`,
            transition: `opacity 600ms var(--ease-organic) ${phase === 1 ? s.d : 0}ms, transform 900ms var(--ease-organic) ${phase === 1 ? s.d : 0}ms`,
          }}
        >
          {s.label}
        </span>
      ))}

      <div className="absolute bottom-4 left-0 right-0 z-10 space-y-2 px-3">
        {OUTPUTS.map((o, i) => (
          <div
            key={o.title}
            className="surface-card flex items-center justify-between px-4 py-3"
            style={{
              opacity: phase === 2 ? 1 : 0,
              transform: phase === 2 ? "none" : "translateY(16px)",
              transition: `all 700ms var(--ease-organic) ${400 + i * 160}ms`,
            }}
          >
            <span className="font-display text-base">{o.title}</span>
            <span className="text-xs text-muted-foreground">{o.sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
}