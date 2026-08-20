import type { AccountLookup, Platform } from "./social.server";

export type Answers = {
  goal: string;
  level: string;
  time: string;
  blocker: string;
  priority: string;
};

export type Confidence = "high" | "medium" | "limited" | "insufficient";

export type Pillar = {
  key: string;
  label: string;
  value: number | null;
  confidence: Confidence;
  note: string;
};

export const CONFIDENCE_LABEL: Record<Confidence, string> = {
  high: "Confiance élevée",
  medium: "Confiance moyenne",
  limited: "Données limitées",
  insufficient: "Données insuffisantes",
};

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

function ratioScore(value: number, target: number) {
  return clamp((Math.log10(1 + value) / Math.log10(1 + target)) * 100);
}

export type Diagnostic = {
  account: Extract<AccountLookup, { status: "found" }> | null;
  platform: Platform;
  answers: Answers;
  pillars: Pillar[];
  score: number | null;
  scoreBasis: "mixed" | "declarative";
  known: string[];
  deduced: string[];
  dna: { label: string; value: string; source: "known" | "deduced" }[];
  strengths: string[];
  frictions: string[];
  underused: string[];
  swing: string[];
  lever: { title: string; why: string; impact: string; effort: string; proof: string };
  nextAction: { title: string; why: string; impact: string; effort: string; priority: string };
  plan: { today: string; week: string[]; month: string[] };
  potential: { level: string; factors: string[]; limits: string[]; confidence: Confidence };
  health: { value: number; note: string };
};

const GOAL_ACTION: Record<string, string> = {
  views: "Publie 3 variantes du même sujet avec 3 accroches différentes sur 5 jours.",
  followers:
    "Ajoute une raison de te suivre explicite à la fin de tes 3 prochaines publications, formulée différemment à chaque fois.",
  engagement:
    "Termine tes 3 prochaines publications par une question fermée, et réponds à chaque commentaire dans l'heure.",
  pro: "Réécris ta bio en une phrase de positionnement + une preuve, puis épingle ton contenu le plus explicite.",
  plateau:
    "Isole tes 3 meilleures publications et tes 3 plus faibles, et note ce qui change dans les 3 premières secondes.",
};

export function buildDiagnostic(
  platform: Platform,
  answers: Answers,
  lookup: AccountLookup | null,
): Diagnostic {
  const account = lookup && lookup.status === "found" ? lookup : null;
  const known: string[] = [];
  const deduced: string[] = [];
  const pillars: Pillar[] = [];

  const followers = account?.followers ?? null;
  const posts = account?.posts ?? null;
  const likes = account?.totalLikes ?? null;

  if (account) {
    known.push(`Le compte @${account.handle} existe et est public.`);
    if (account.displayName) known.push(`Nom affiché : ${account.displayName}.`);
    if (account.bio) known.push("Une bio est renseignée sur le profil.");
    if (followers !== null)
      known.push(`${followers.toLocaleString("fr-FR")} abonnés (donnée publique).`);
    if (posts !== null) known.push(`${posts.toLocaleString("fr-FR")} publications visibles.`);
    if (likes !== null)
      known.push(`${likes.toLocaleString("fr-FR")} likes cumulés (donnée publique).`);
  }

  // Profil
  if (account) {
    const bioLen = account.bio?.trim().length ?? 0;
    const v = clamp(
      (account.displayName ? 25 : 0) +
        (bioLen > 0 ? 20 : 0) +
        (bioLen > 40 ? 20 : 0) +
        (bioLen > 90 ? 10 : 0) +
        (account.avatarUrl ? 15 : 0) +
        (account.verified ? 10 : 0),
    );
    pillars.push({
      key: "profile",
      label: "Profil",
      value: v,
      confidence: "high",
      note:
        bioLen === 0
          ? "Aucune bio détectée : un visiteur ne sait pas en 2 secondes pourquoi rester."
          : bioLen < 40
            ? "Bio très courte : le positionnement reste implicite."
            : "Bio lisible : le positionnement est au moins énoncé.",
    });
    deduced.push(
      bioLen < 40
        ? "Ton profil se lit vite mais explique peu : un nouveau visiteur doit deviner ta promesse."
        : "Ton profil pose un cadre lisible pour un nouveau visiteur.",
    );
  } else {
    pillars.push({
      key: "profile",
      label: "Profil",
      value: null,
      confidence: "insufficient",
      note: "Le profil public n'a pas pu être lu. Rien n'est estimé ici.",
    });
  }

  // Engagement
  if (followers !== null && likes !== null && posts && posts > 0) {
    const perPost = likes / posts;
    const rate = followers > 0 ? (perPost / followers) * 100 : 0;
    pillars.push({
      key: "engagement",
      label: "Engagement",
      value: clamp((rate / 12) * 100),
      confidence: "medium",
      note: `Environ ${Math.round(perPost).toLocaleString("fr-FR")} likes par publication en moyenne cumulée, soit ~${rate.toFixed(1)}% de ton audience. C'est un ratio historique, pas une mesure des 30 derniers jours.`,
    });
    deduced.push(
      rate > 6
        ? "Ton audience réagit fortement par rapport à sa taille : le format touche juste."
        : "Le ratio réaction/audience reste modéré : le contenu circule surtout hors de ta base.",
    );
  } else {
    pillars.push({
      key: "engagement",
      label: "Engagement",
      value: null,
      confidence: "insufficient",
      note: "Les compteurs d'engagement publics ne sont pas disponibles pour ce compte.",
    });
  }

  // Contenu (volume public)
  if (posts !== null) {
    pillars.push({
      key: "content",
      label: "Contenu",
      value: ratioScore(posts, 300),
      confidence: "medium",
      note: `${posts.toLocaleString("fr-FR")} publications visibles. Le volume est mesuré, la qualité ne l'est pas encore.`,
    });
  } else {
    pillars.push({
      key: "content",
      label: "Contenu",
      value: null,
      confidence: "insufficient",
      note: "Le nombre de publications n'a pas pu être récupéré.",
    });
  }

  // Régularité (déclaratif)
  const timeScore: Record<string, number> = {
    "<2h": 35,
    "2-5h": 58,
    "5-10h": 78,
    "10h+": 92,
  };
  pillars.push({
    key: "cadence",
    label: "Régularité",
    value: timeScore[answers.time] ?? 50,
    confidence: "limited",
    note: "Basé sur le temps que tu as déclaré, pas encore sur tes dates de publication réelles.",
  });

  // Momentum
  pillars.push({
    key: "momentum",
    label: "Momentum",
    value: null,
    confidence: "insufficient",
    note: "Le momentum se mesure sur plusieurs relevés. Il s'activera au deuxième passage de VYR UP.",
  });

  // Opportunités
  const oppBase: Record<string, number> = {
    ideas: 74,
    performance: 66,
    consistency: 70,
    engagement: 68,
    strategy: 80,
  };
  pillars.push({
    key: "opportunity",
    label: "Opportunités",
    value: oppBase[answers.blocker] ?? 70,
    confidence: "limited",
    note: "Estimé à partir du frein que tu as décrit et de ce qui est lisible sur ton profil.",
  });

  const measured = pillars.filter((p) => p.value !== null);
  const score = measured.length
    ? clamp(measured.reduce((s, p) => s + p.value!, 0) / measured.length)
    : null;
  const scoreBasis: Diagnostic["scoreBasis"] = account ? "mixed" : "declarative";

  const levelLabel: Record<string, string> = {
    beginner: "Débutant",
    intermediate: "Intermédiaire",
    advanced: "Avancé",
    pro: "Professionnel",
  };

  const dna: Diagnostic["dna"] = [
    account?.displayName
      ? { label: "Identité", value: account.displayName, source: "known" as const }
      : { label: "Identité", value: "Non lisible publiquement", source: "known" as const },
    {
      label: "Niveau déclaré",
      value: levelLabel[answers.level] ?? "—",
      source: "known" as const,
    },
    {
      label: "Rythme possible",
      value: answers.time,
      source: "known" as const,
    },
    {
      label: "Axe de travail",
      value:
        answers.blocker === "ideas"
          ? "Production d'idées"
          : answers.blocker === "performance"
            ? "Performance des contenus"
            : answers.blocker === "consistency"
              ? "Constance"
              : answers.blocker === "engagement"
                ? "Relation à l'audience"
                : "Stratégie",
      source: "deduced" as const,
    },
    {
      label: "Densité de publication",
      value:
        posts === null
          ? "Non mesurable"
          : posts > 200
            ? "Élevée"
            : posts > 60
              ? "Moyenne"
              : "Faible",
      source: posts === null ? "deduced" : "known",
    },
    {
      label: "Terrain principal",
      value: platform === "tiktok" ? "TikTok" : "Instagram",
      source: "known" as const,
    },
  ];

  const strengths: string[] = [];
  const frictions: string[] = [];
  const underused: string[] = [];

  if (account?.bio && account.bio.length > 40)
    strengths.push("Ta bio dit quelque chose de concret : c'est un point d'appui rare.");
  if (
    followers !== null &&
    likes !== null &&
    posts &&
    followers > 0 &&
    likes / posts / followers > 0.05
  )
    strengths.push("Ton audience réagit au-dessus de sa taille : la base est saine.");
  if (answers.level === "advanced" || answers.level === "pro")
    strengths.push("Tu as déjà des repères de production : les tests coûteront moins cher.");
  if (!strengths.length)
    strengths.push(
      "Tu arrives avec un objectif clair, ce qui rend les prochains tests exploitables.",
    );

  if (!account) frictions.push("Sans lecture publique du compte, l'analyse reste déclarative.");
  if (account && (!account.bio || account.bio.length < 40))
    frictions.push("Ta bio ne convertit pas un visiteur curieux en abonné.");
  if (answers.time === "<2h")
    frictions.push(
      "Moins de 2h par semaine : la régularité sera le facteur limitant avant la créativité.",
    );
  if (answers.blocker === "ideas")
    frictions.push(
      "La recherche d'idées consomme le temps qui devrait aller au montage et au test.",
    );

  underused.push(
    posts && posts > 40
      ? "Ton catalogue existant : tes anciens sujets performants peuvent être rejoués sous un autre angle."
      : "Le rejeu : refaire un sujet qui a marché est le levier le moins coûteux et le plus ignoré.",
  );
  underused.push("Les 3 premières secondes : c'est là que se joue la majorité de la diffusion.");

  const swing = [
    "Publier deux fois le même sujet avec deux accroches opposées, et garder la gagnante.",
    "Transformer ta bio en promesse vérifiable plutôt qu'en description.",
    "Fixer un jour de publication fixe pendant 3 semaines pour créer un point de comparaison.",
  ];

  const leverTitle =
    answers.blocker === "ideas"
      ? "Construire un stock d'angles au lieu de chercher des idées"
      : answers.blocker === "consistency"
        ? "Verrouiller un rythme tenable avant d'améliorer la qualité"
        : answers.blocker === "engagement"
          ? "Provoquer la réponse plutôt que l'attendre"
          : answers.blocker === "performance"
            ? "Retravailler l'ouverture de tes contenus"
            : "Clarifier ton positionnement avant de produire plus";

  return {
    account,
    platform,
    answers,
    pillars,
    score,
    scoreBasis,
    known,
    deduced,
    dna,
    strengths,
    frictions,
    underused,
    swing,
    lever: {
      title: leverTitle,
      why: "C'est le point où ton frein déclaré et ce que montre ton profil pointent dans la même direction.",
      impact: "Élevé",
      effort: answers.time === "<2h" ? "Faible à modéré" : "Modéré",
      proof: account
        ? `Lecture publique de @${account.handle} + tes 5 réponses de cadrage.`
        : "Tes 5 réponses de cadrage uniquement (lecture publique indisponible).",
    },
    nextAction: {
      title: GOAL_ACTION[answers.goal] ?? GOAL_ACTION["views"]!,
      why: "Cette action produit une donnée comparable dès la semaine prochaine, ce qui alimente ta mémoire de croissance.",
      impact: "Mesurable sous 7 jours",
      effort: "1 session",
      priority: "Priorité 1",
    },
    plan: {
      today:
        "Écris en une phrase ce que quelqu'un doit comprendre de toi en 3 secondes, et compare-la à ta bio actuelle.",
      week: [
        GOAL_ACTION[answers.goal] ?? GOAL_ACTION["views"]!,
        "Relis tes 5 dernières publications et note uniquement leur première phrase.",
        "Choisis un sujet à rejouer sous un angle différent.",
      ],
      month: [
        "Tenir un rythme identique 4 semaines pour créer une base de comparaison fiable.",
        "Lancer 2 expériences avec une hypothèse écrite avant publication.",
        "Repasser le diagnostic pour activer le momentum et l'historique.",
      ],
    },
    potential: {
      level:
        score === null
          ? "Non estimable"
          : score > 70
            ? "Élevé"
            : score > 45
              ? "Réel"
              : "À construire",
      factors: [
        answers.time === "10h+" ? "Temps disponible important" : "Temps disponible contraint",
        account ? "Profil public lisible" : "Profil public non lisible",
      ],
      limits: [
        "Aucune donnée historique disponible au premier passage.",
        "Les performances par publication ne sont pas accessibles publiquement.",
      ],
      confidence: account ? "medium" : "limited",
    },
    health: {
      value: timeScore[answers.time] ?? 50,
      note: "Indicateur de stabilité de stratégie, basé sur le temps déclaré. Il deviendra factuel avec l'historique.",
    },
  };
}

/**
 * Simple-diagnostic summary shown right after the analysis: score, main
 * problem, best opportunity, next action. Everything here is derived from
 * the same `Diagnostic` object produced by `buildDiagnostic` — nothing is
 * invented or hardcoded.
 */
export type DiagnosticSummary = {
  score: number;
  scoreConfidence: Confidence | "mixed";
  scoreNote: string;
  problem: string;
  opportunity: string;
  action: string;
};

export function summarizeDiagnostic(d: Diagnostic): DiagnosticSummary {
  const score = d.score ?? 0;

  const scoreNote =
    score >= 75
      ? "Des bases solides : il s'agit surtout d'accélérer ce qui marche déjà."
      : score >= 50
        ? "Des bases réelles, avec un point de friction net qui freine le reste."
        : score >= 25
          ? "Le potentiel existe, mais la structure n'est pas encore posée."
          : "Tout est à construire — en commençant par une seule chose à la fois.";

  const problem =
    d.frictions[0] ??
    (d.account
      ? "Ton profil ne permet pas encore de comprendre en quelques secondes pourquoi te suivre."
      : "Le profil public n'a pas pu être lu : le diagnostic manque de matière factuelle pour aller plus loin.");

  const opportunity = d.lever.title;
  const action = d.nextAction.title;

  return {
    score,
    scoreConfidence: d.scoreBasis === "mixed" ? "mixed" : "limited",
    scoreNote,
    problem,
    opportunity,
    action,
  };
}
