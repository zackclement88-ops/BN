import { Mascot } from "../Mascot";
import { Reveal } from "../Reveal";
import { useInView } from "@/hooks/use-scroll-progress";

const DNA = [
  { k: "Niche", v: "Créativité appliquée", w: 0.88 },
  { k: "Style", v: "Pédagogue, calme, direct", w: 0.74 },
  { k: "Formats", v: "Tuto court · Coulisses", w: 0.81 },
  { k: "Habitudes", v: "3 posts / semaine, le soir", w: 0.56 },
  { k: "Forces", v: "Clarté des démonstrations", w: 0.92 },
];

export function CreatorDna() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <section className="relative px-5 py-28">
      <div ref={ref} className="mx-auto max-w-6xl">
        <Reveal>
          <p className="eyebrow">Creator DNA</p>
          <h2 className="display-huge mt-4 max-w-3xl text-[clamp(2.2rem,6vw,4.4rem)]">
            Ce qui te rend reconnaissable, écrit noir sur blanc.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div className="relative flex h-[340px] items-center justify-center">
            <div aria-hidden="true" className="glow-clay absolute inset-0 opacity-60" />
            <svg viewBox="0 0 300 300" className="h-full w-full" aria-hidden="true">
              {DNA.map((d, i) => {
                const r = 40 + i * 24;
                return (
                  <circle
                    key={d.k}
                    cx="150"
                    cy="150"
                    r={r}
                    fill="none"
                    stroke={i % 2 ? "var(--moss)" : "var(--clay)"}
                    strokeWidth="6"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={inView ? 1 - d.w * 0.75 : 1}
                    transform={`rotate(${-90 + i * 18} 150 150)`}
                    opacity={0.85}
                    style={{
                      transition: `stroke-dashoffset 1200ms var(--ease-organic) ${i * 140}ms`,
                    }}
                  />
                );
              })}
            </svg>
            <div className="absolute">
              <Mascot size={74} state="discovery" float />
            </div>
          </div>

          <ul className="space-y-3">
            {DNA.map((d, i) => (
              <li
                key={d.k}
                className="night-card px-6 py-5"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "none" : "translateX(24px)",
                  transition: `all 650ms var(--ease-organic) ${i * 110}ms`,
                }}
              >
                <div className="flex items-baseline justify-between gap-6">
                  <span className="eyebrow">{d.k}</span>
                  <span className="font-display text-lg">{d.v}</span>
                </div>
                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: inView ? `${d.w * 100}%` : "0%",
                      background: "var(--gradient-warm)",
                      transition: `width 1000ms var(--ease-organic) ${200 + i * 110}ms`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}


