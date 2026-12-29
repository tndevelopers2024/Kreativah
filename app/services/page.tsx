import type { Metadata } from "next";
import { PillLink } from "@/components/button";
import { HomeMotion } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { QuoteSection } from "@/components/quote-section";
import { ServiceRoad } from "@/components/service-road";
import planning from "@/images/post-plan.jpg";

export const metadata: Metadata = {
  title: "Services",
  description: "Branding, design, websites, search, social media, ads, video and messaging from one team.",
};

export default function ServicesPage() {
  return (
    <HomeMotion>
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}"}</style></noscript>

      <PageHero
        title="Eight services, one team"
        lead="Take one service or take several. Everything is planned together, so your brand looks the same everywhere."
        photo={planning}
        focus="object-[70%_40%]"
      >
        <PillLink href="#quote">Get a quote</PillLink>
      </PageHero>

      <section className="wrap section-y" aria-label="All services">
        <ServiceRoad />
      </section>

      <QuoteSection />
    </HomeMotion>
  );
}
