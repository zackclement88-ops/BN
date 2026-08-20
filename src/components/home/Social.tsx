import { Reveal } from "../Reveal";
import { Mascot } from "../Mascot";
import a1 from "@/assets/avis-1.jpg";
import a2 from "@/assets/avis-2.jpg";
import a3 from "@/assets/avis-3.jpg";
import a4 from "@/assets/avis-4.jpg";
import a5 from "@/assets/avis-5.jpg";
import a6 from "@/assets/avis-6.jpg";
import { useSiteLanguage } from "@/lib/site-language";

const STEPS = [
  {
    n: "01",
    t: "Connecte ton profil",
    d: "Indique ton pseudo TikTok ou Instagram. VYR UP utilise uniquement les informations publiques.",
  },
  {
    n: "02",
    t: "Comprends tes signaux",
    d: "Découvre les formats qui attirent ton audience et les points qui freinent ta progression.",
  },
  {
    n: "03",
    t: "Reçois des idées adaptées",
    d: "Obtiens des angles, des accroches et des scripts pensés pour ton univers créatif.",
  },
  {
    n: "04",
    t: "Publie avec intention",
    d: "Teste une recommandation, observe le résultat et transforme chaque post en apprentissage.",
  },
];

export function HowItWorks() {
  const { t } = useSiteLanguage();
  const steps = [
    ["01", t("step1Title"), t("step1Text")],
    ["02", t("step2Title"), t("step2Text")],
    ["03", t("step3Title"), t("step3Text")],
    ["04", t("step4Title"), t("step4Text")],
  ] as const;
  return (
    <section id="comment-ca-marche" className="border-t border-white/5 bg-secondary/40 px-5 py-28 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="display-huge mx-auto max-w-3xl text-center text-[clamp(2.6rem,7vw,5rem)]">
            {t("howLead")} <span className="text-gradient-warm">{t("howGradient")}</span>
          </h2>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([number, title, text]) => (
            <article key={number} className="night-card p-5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-sm font-semibold text-foreground">
                {number}
              </span>
              <h3 className="mt-5 font-display text-lg text-foreground">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const REVIEWS = [
  {
    img: a1,
    name: "Louise",
    handle: "@louise.cree",
    text: "En 6 semaines j'ai enfin compris quel format tenait mon audience. Mes vues moyennes ont doublé sans publier plus.",
  },
  {
    img: a2,
    name: "Sylvain",
    handle: "@sylvain.moove",
    text: "Ce n'est pas un tableau de stats de plus. C'est la première fois qu'un outil m'explique pourquoi une vidéo a marché.",
  },
  {
    img: a3,
    name: "Amina",
    handle: "@amina.studio",
    text: "Le Creator DNA a mis des mots sur ce que je faisais sans le savoir. J'ai arrêté de copier les autres.",
  },
  {
    img: a4,
    name: "Jérémy",
    handle: "@jeremy.parle",
    text: "Une action par semaine, avec sa raison. J'ai gagné 27 000 abonnés en 4 mois en travaillant moins.",
  },
  {
    img: a5,
    name: "Clara",
    handle: "@clara.daily",
    text: "Les tests hebdo m'ont sortie du hasard. Je sais désormais ce que je teste et ce que j'en apprends.",
  },
  {
    img: a6,
    name: "Yanis",
    handle: "@yanis.build",
    text: "VYR UP retient mes résultats. Après deux mois, les recommandations sont vraiment taillées pour mon compte.",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-sun" aria-hidden="true">
          <path d="M10 1.6l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.6 4.9 17.3l1-5.7-4.1-4 5.7-.8z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const { t } = useSiteLanguage();
  return (
    <section className="border-t border-white/5 px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-center gap-4 text-center">
            <Mascot size={72} state="cheer" />
            <h2 className="display-huge max-w-3xl text-[clamp(2.2rem,6vw,4rem)]">
              {t("testimonialsTitle")} <span className="text-gradient-warm">{t("testimonialsGradient")}</span> {t("testimonialsEnd")}
            </h2>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.handle} delay={(i % 3) * 90}>
              <figure className="night-card h-full p-7">
                <div className="flex items-center gap-4">
                  <img
                    src={r.img}
                    alt={`Portrait de ${r.name}, créateur utilisant VYR UP`}
                    loading="lazy"
                    width={512}
                    height={512}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-lg leading-tight">{r.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{r.handle}</p>
                  </div>
                  <div className="ml-auto">
                    <Stars />
                  </div>
                </div>
                <blockquote className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  « {r.text} »
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
