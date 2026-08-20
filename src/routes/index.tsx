import { createFileRoute } from "@tanstack/react-router";
import { NightFooter, NightNav } from "@/components/home/NightNav";
import { HeroNight } from "@/components/home/HeroNight";
import { Features, PricingCta } from "@/components/home/Systems";
import { HowItWorks, Testimonials } from "@/components/home/Social";
import { CreatorDna } from "@/components/home/Insight";
import { SiteLanguageProvider } from "@/lib/site-language";

const TITLE = "VYR UP — Le système de croissance des créateurs";
const DESC =
  "VYR UP analyse ton compte TikTok ou Instagram, comprend ce qui te distingue et te donne ta prochaine meilleure action.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLanguageProvider>
      <div className="vyr-night min-h-screen overflow-x-hidden bg-background text-foreground">
        <NightNav />
        <main>
          <HeroNight />
          <HowItWorks />
          <CreatorDna />
          <Features />
          <Testimonials />
          <PricingCta />
        </main>
        <NightFooter />
      </div>
    </SiteLanguageProvider>
  );
}
