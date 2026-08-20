import { createFileRoute } from "@tanstack/react-router";
import { NightFooter, NightNav } from "@/components/home/NightNav";
import { SiteLanguageProvider } from "@/lib/site-language";

const TITLE = "Conditions d'utilisation — VYR UP";
const DESC = "Les conditions d'utilisation du service de diagnostic créateur VYR UP.";

export const Route = createFileRoute("/terms")({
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
  component: Terms,
});

function Terms() {
  return (
    <SiteLanguageProvider>
      <div className="vyr-night min-h-screen overflow-x-hidden bg-black text-foreground">
        <NightNav />
        <main className="mx-auto max-w-3xl px-5 pb-24 pt-36">
          <p className="eyebrow text-clay">VYR UP · Informations légales</p>
          <h1 className="display-huge mt-5 text-[clamp(2.4rem,6vw,4.4rem)]">Conditions générales d'utilisation</h1>
          <p className="mt-5 text-sm text-muted-foreground">Dernière mise à jour : 19 août 2026</p>
          <div className="legal-copy mt-12 space-y-10 text-muted-foreground">
            <section>
              <h2>1. Objet du service</h2>
              <p>VYR UP est un outil d'analyse et de planification pour les créateurs. Il lit des signaux accessibles publiquement et les combine avec tes réponses pour proposer des recommandations, des idées et des scripts.</p>
            </section>
            <section>
              <h2>2. Accès et utilisation</h2>
              <p>Tu dois fournir des informations exactes et utiliser le service pour ton propre compte ou avec l'autorisation du titulaire. Tu ne dois pas tenter de contourner les limites techniques, perturber le service ou accéder aux données d'un autre utilisateur.</p>
              <p>VYR UP ne demande pas et ne doit pas recevoir ton mot de passe TikTok ou Instagram.</p>
            </section>
            <section>
              <h2>3. Recommandations générées</h2>
              <p>Les analyses et suggestions sont des aides à la décision. Elles peuvent être incomplètes, notamment lorsque les plateformes rendent certaines données indisponibles, et elles ne garantissent ni vues, ni abonnés, ni revenus.</p>
              <p>Tu restes responsable des contenus publiés, des droits que tu détiens et du respect des règles de chaque plateforme.</p>
            </section>
            <section>
              <h2>4. Contenus et propriété</h2>
              <p>Tu conserves tes droits sur les contenus que tu fournis et publies. Tu accordes à VYR UP uniquement l'autorisation nécessaire pour traiter ces informations et générer ton diagnostic.</p>
              <p>Le logiciel, la marque, les modèles d'interface et les éléments originaux de VYR UP restent protégés par leurs droits respectifs.</p>
            </section>
            <section>
              <h2>5. Disponibilité et évolution</h2>
              <p>Nous faisons évoluer le service, ses fonctionnalités et ses limites. Une fonctionnalité peut être modifiée ou interrompue pour des raisons techniques, de sécurité ou de conformité.</p>
            </section>
            <section>
              <h2>6. Limitation</h2>
              <p>Dans la mesure permise par la loi, VYR UP ne peut être tenu responsable des décisions prises à partir d'une recommandation, des changements de règles d'une plateforme ou des performances d'un contenu.</p>
            </section>
            <section>
              <h2>7. Contact</h2>
              <p>Pour toute question concernant ces conditions : <a href="mailto:support@vyrup.app">support@vyrup.app</a>.</p>
            </section>
          </div>
        </main>
        <NightFooter />
      </div>
    </SiteLanguageProvider>
  );
}
