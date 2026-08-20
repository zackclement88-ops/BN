export type Question = {
  id: "goal" | "level" | "time" | "blocker" | "priority";
  index: string;
  title: string;
  hint?: string;
  options: { value: string; label: string; sub: string }[];
};

export const QUESTIONS: Question[] = [
  {
    id: "goal",
    index: "01",
    title: "Qu'est-ce que tu cherches vraiment en ce moment ?",
    hint: "Une seule réponse. C'est elle qui oriente tout le diagnostic.",
    options: [
      { value: "views", label: "Plus de vues", sub: "Sortir de ma bulle d'audience" },
      { value: "followers", label: "Plus d'abonnés", sub: "Transformer les vues en communauté" },
      { value: "engagement", label: "Plus d'engagement", sub: "Créer de vraies réactions" },
      { value: "pro", label: "Professionnaliser", sub: "Passer du hobby à l'activité" },
      { value: "plateau", label: "Comprendre pourquoi je stagne", sub: "Je publie, il ne se passe rien" },
    ],
  },
  {
    id: "level",
    index: "02",
    title: "Où en es-tu aujourd'hui ?",
    hint: "Réponds selon ta situation actuelle, sans chercher la réponse parfaite.",
    options: [
      { value: "beginner", label: "Débutant", sub: "Je commence, je cherche mes marques" },
      { value: "intermediate", label: "Intermédiaire", sub: "Je publie régulièrement" },
      { value: "advanced", label: "Avancé", sub: "J'ai déjà des contenus qui marchent" },
      { value: "pro", label: "Professionnel", sub: "C'est mon activité" },
    ],
  },
  {
    id: "time",
    index: "03",
    title: "Combien de temps peux-tu réellement y consacrer chaque semaine ?",
    hint: "Réponds avec la vraie réponse, pas la réponse idéale.",
    options: [
      { value: "<2h", label: "Moins de 2h", sub: "Entre deux choses" },
      { value: "2-5h", label: "2 à 5h", sub: "Un créneau par semaine" },
      { value: "5-10h", label: "5 à 10h", sub: "Un vrai rythme" },
      { value: "10h+", label: "Plus de 10h", sub: "C'est central dans ma semaine" },
    ],
  },
  {
    id: "blocker",
    index: "04",
    title: "Qu'est-ce qui te bloque le plus ?",
    hint: "Choisis le point qui te ralentit le plus en ce moment.",
    options: [
      { value: "ideas", label: "Les idées", sub: "Je sèche, ou je doute de mes sujets" },
      { value: "performance", label: "La performance", sub: "Je publie mais ça ne décolle pas" },
      { value: "consistency", label: "La régularité", sub: "Je tiens deux semaines puis j'arrête" },
      { value: "engagement", label: "L'engagement", sub: "Des vues, mais peu de réactions" },
      { value: "strategy", label: "La stratégie", sub: "Je n'ai pas de direction claire" },
    ],
  },
  {
    id: "priority",
    index: "05",
    title: "Sur quoi veux-tu que VYR UP tape en premier ?",
    hint: "Une seule priorité suffit pour construire un plan vraiment utile.",
    options: [
      { value: "hooks", label: "Mes 3 premières secondes", sub: "L'ouverture de mes contenus" },
      { value: "positioning", label: "Mon positionnement", sub: "Ce que je représente" },
      { value: "cadence", label: "Mon rythme", sub: "Tenir dans la durée" },
      { value: "audience", label: "Ma relation à l'audience", sub: "Créer de la conversation" },
    ],
  },
];

/** Q5 wording adapts to the answers already given. */
export function priorityQuestion(blocker?: string): Question {
  const base = QUESTIONS[4]!;
  if (blocker === "ideas")
    return { ...base, hint: "Tu as dit que les idées te bloquent : ce choix décide de l'angle d'attaque." };
  if (blocker === "consistency")
    return { ...base, hint: "Tu as dit que la régularité te bloque : ce choix décide de l'ordre du plan." };
  return { ...base, hint: "Ce choix décide de l'ordre de ton plan personnalisé." };
}