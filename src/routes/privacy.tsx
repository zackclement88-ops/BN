import { createFileRoute } from "@tanstack/react-router";
import { NightFooter, NightNav } from "@/components/home/NightNav";
import { SiteLanguageProvider } from "@/lib/site-language";

const TITLE = "Confidentialité — VYR UP";
const DESC =
  "Comment VYR UP utilise uniquement des données publiques pour analyser ton compte créateur.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <SiteLanguageProvider>
      <div className="vyr-night min-h-screen overflow-x-hidden bg-black text-foreground">
        <NightNav />
        <main className="mx-auto max-w-3xl px-5 pb-24 pt-36">
          <p className="eyebrow text-clay">VYR UP · Informations légales</p>
          <h1 className="display-huge mt-5 text-[clamp(2.4rem,6vw,4.4rem)]">Politique de confidentialité</h1>
          <p className="mt-5 text-sm text-muted-foreground">Dernière mise à jour : 19 août 2026</p>
          <div className="legal-copy mt-12 space-y-10 text-muted-foreground">
            <section>
              <h2>1. Notre approche</h2>
              <p>VYR UP aide les créateurs à comprendre leur présence sur TikTok et Instagram. Cette politique explique quelles informations sont utilisées pour produire un diagnostic, des idées et des recommandations.</p>
              <p>Nous privilégions les données publiques et la transparence : lorsqu'une information n'est pas accessible, nous l'indiquons au lieu de l'inventer.</p>
            </section>
            <section>
              <h2>2. Informations utilisées</h2>
              <ul>
                <li>Le pseudo et la plateforme que tu renseignes.</li>
                <li>Les informations publiques disponibles sur ton profil et tes contenus.</li>
                <li>Les réponses que tu donnes au questionnaire pour contextualiser l'analyse.</li>
                <li>Les données techniques nécessaires au fonctionnement, à la sécurité et au dépannage du service.</li>
              </ul>
            </section>
            <section>
              <h2>3. Pourquoi nous les utilisons</h2>
              <p>Ces informations servent à analyser ton positionnement, repérer des tendances dans tes contenus, calculer des indicateurs et générer des pistes d'action adaptées à ton compte.</p>
              <p>Elles ne servent pas à vendre des listes de créateurs et nous ne demandons jamais ton mot de passe de réseau social.</p>
            </section>
            <section>
              <h2>4. Services techniques</h2>
              <p>VYR UP peut s'appuyer sur des prestataires d'hébergement, de stockage, d'observabilité et de génération de texte. Ils n'utilisent les informations transmises que pour fournir le service selon nos instructions.</p>
            </section>
            <section>
              <h2>5. Conservation et sécurité</h2>
              <p>Nous conservons les informations aussi longtemps que nécessaire au fonctionnement de ton espace, à la mémoire de tes analyses et au respect de nos obligations. Tu peux demander leur suppression en écrivant à support@vyrup.app.</p>
              <p>Nous mettons en place des mesures raisonnables de protection, sans pouvoir garantir une sécurité absolue pour un service accessible en ligne.</p>
            </section>
            <section>
              <h2>6. Tes droits</h2>
              <p>Selon ta situation, tu peux demander l'accès, la rectification, la suppression ou la limitation de l'utilisation de tes informations. Contacte-nous à support@vyrup.app pour exercer ces droits.</p>
            </section>
            <section>
              <h2>7. Contact</h2>
              <p>Pour toute question relative à cette politique : <a href="mailto:support@vyrup.app">support@vyrup.app</a>.</p>
            </section>
          </div>
        </main>
        <NightFooter />
      </div>
    </SiteLanguageProvider>
  );
}
