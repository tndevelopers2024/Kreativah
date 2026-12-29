import type { Metadata } from "next";
import { PillLink } from "@/components/button";
import { HomeMotion } from "@/components/motion";
import { OneShoot } from "@/components/one-shoot";
import { workCards } from "@/components/our-work";
import { PageHero } from "@/components/page-hero";
import { QuoteSection } from "@/components/quote-section";
import { Testimonials } from "@/components/testimonials";
import { HoverStack } from "@/components/ui/hover-stack";
import camera from "@/images/photoshoot-close.jpg";

export const metadata: Metadata = {
  title: "Our work",
  description: "Work by Kreativah, a digital marketing agency.",
};

export default function WorkPage() {
  const has = workCards.length > 0;
  // The pile holds five cards, so more projects go in further rows.
  const rows = Array.from({ length: Math.ceil(workCards.length / 5) }, (_, i) => workCards.slice(i * 5, i * 5 + 5));
  return (
    <HomeMotion>
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}"}</style></noscript>

      <PageHero
        title="Our work"
        lead={has ? "Projects we have finished, shared with our clients’ permission. Each one says what we did." : "Client projects will appear here once they are ready to share. Until then, this is how we plan a shoot."}
        photo={camera}
        focus="object-[72%_50%]"
      >
        <PillLink href="#quote">Get a quote</PillLink>
      </PageHero>

      {has && (
        <section className="wrap section-y flex flex-col gap-4 overflow-x-clip xl:gap-12" aria-labelledby="projects">
          <h2 id="projects" className="sr-only">Projects</h2>
          {rows.map((cards) => <HoverStack key={cards[0].title} cards={cards} size="large" swipe />)}
        </section>
      )}

      <OneShoot />

      {/* Only shown to visitors once there are real reviews. */}
      <Testimonials />

      <QuoteSection />
    </HomeMotion>
  );
}
