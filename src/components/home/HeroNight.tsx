import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Mascot } from "../Mascot";
import { useSiteLanguage } from "@/lib/site-language";

export function HeroNight() {
  const { t } = useSiteLanguage();
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1200);
    const t2 = setTimeout(() => setPhase(2), 3200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setTilt({ x, y });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-36 lg:pb-32 lg:pt-40">
      <div
        aria-hidden="true"
        className="glow-clay pointer-events-none absolute -top-40 left-1/2 h-[620px] w-[620px] -translate-x-1/2 opacity-70"
      />
      <div
        aria-hidden="true"
        className="glow-moss pointer-events-none absolute -bottom-52 right-0 h-[520px] w-[520px] opacity-60"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <h1 className="animate-pop display-huge text-[clamp(2.35rem,6.2vw,4.35rem)] leading-[0.98]">
            {t("heroTitle")}
            <span className="block text-gradient-warm">{t("heroGradient")}</span>
            {t("heroLast") && <span className="block text-gradient-warm">{t("heroLast")}</span>}
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
            {t("heroDescription")}
          </p>
          <div className="mt-10">
            <span className="inline-flex rounded-full bg-[linear-gradient(110deg,#f4ff75,#a8e063_52%,#43c98b)] p-px shadow-[0_0_24px_-12px_rgba(174,236,99,0.8)]">
              <Link
                to="/start"
                className="group inline-flex items-center gap-2 rounded-full bg-[#09090d] px-7 py-4 text-base font-medium text-foreground transition-colors hover:bg-[#14141c]"
              >
                {t("start")}
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
            </span>
            <p className="mt-4 text-sm text-muted-foreground">
              <span className="text-sun">★★★★★</span> <span className="ml-2">4,8</span>
              <span className="mx-2">·</span> {t("creators")}
            </p>
          </div>
        </div>

          <div
            className="relative mx-auto flex h-[500px] w-full max-w-xl items-center justify-center sm:h-[620px]"
          style={{
            transform: `perspective(1200px) rotateY(${tilt.x * 3}deg) rotateX(${-tilt.y * 2.4}deg)`,
            transition: "transform 600ms var(--ease-organic)",
          }}
        >
          <div className="relative flex h-[390px] w-[min(100%,460px)] items-center justify-center">
            <Mascot
              size={148}
              float={phase < 2}
              state={phase === 0 ? "curious" : phase === 1 ? "analysing" : "discovery"}
            />
            <div className="creator-note creator-note-idea">
              <span className="text-clay">01</span>
              <span>{t("idea")}</span>
            </div>
            <div className="creator-note creator-note-hook">
              <span className="text-moss">02</span>
              <span>{t("hook")}</span>
            </div>
            <div className="creator-note creator-note-post">
              <span className="text-sun">03</span>
              <span>{t("publish")}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
