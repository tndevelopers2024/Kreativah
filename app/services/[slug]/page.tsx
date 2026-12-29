import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PillLink } from "@/components/button";
import { Faq } from "@/components/faq";
import { Arrow, Icon } from "@/components/icons";
import { Lead } from "@/components/lead";
import { Deal, HomeMotion, Rise } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { QuoteSection } from "@/components/quote-section";
import { ServicePhoto } from "@/components/service-photo";
import { StepLine } from "@/components/step-line";
import { questions } from "@/lib/questions";
import { getServiceCard } from "@/lib/service-cards";
import { getService, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? { title: service.name, description: service.short } : {};
}

// These two matter for every service, so they follow its own questions.
const general = questions.filter((f) => f.q === "How much will it cost?" || f.q === "What do you need from us?");

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const card = getServiceCard((await params).slug);
  if (!card) notFound();
  const s = card.service;
  const related = s.related.flatMap((slug) => getServiceCard(slug) ?? []);

  return (
    <HomeMotion>
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}"}</style></noscript>

      <PageHero back={{ href: "/services", label: "All services" }} title={s.name} tagline={s.headline} lead={s.intro} photo={card.photo} focus={card.wide}>
        <PillLink href="#quote">Get a quote</PillLink>
      </PageHero>

      <section className="wrap section-y" aria-labelledby="includes">
        <div className="text-center">
          <Rise><h2 id="includes" className="t-section">What is <span className="text-red">included</span></h2></Rise>
          <Lead className="mx-auto">Take the parts you need. Everything is planned together, so the pieces still look like one brand.</Lead>
        </div>
        <ul className="mt-12 grid gap-4 max-sm:mt-8 max-sm:gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {s.includes.map((item, i) => (
            <Deal key={item.name} index={i} className="glass flex gap-4 rounded-3xl p-5 sm:flex-col sm:gap-6 sm:p-7 lg:p-8">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-red text-white sm:size-13">
                <Icon name={item.icon} className="size-5 sm:size-6" />
              </span>
              <div>
                <h3 className="font-heading text-[1.1875rem] leading-[1.25] sm:text-[1.5rem] sm:leading-[1.2]">{item.name}</h3>
                <p className="t-text mt-1.5 max-sm:!leading-[1.6] sm:mt-2">{item.detail}</p>
              </div>
            </Deal>
          ))}
          {/* The number of cards is odd here, and a photo takes the room that is left. */}
          {card.second && (
            <Deal index={s.includes.length} className={`relative min-h-60 overflow-hidden rounded-3xl max-sm:hidden ${s.includes.length % 3 === 1 ? "lg:col-span-2" : ""}`}>
              <Image src={card.second} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 66vw, 50vw" className="object-cover" />
            </Deal>
          )}
        </ul>
      </section>

      <section className="wrap section-y" aria-labelledby="steps">
        <div className="text-center">
          <Rise><h2 id="steps" className="t-section">How it <span className="text-red">runs</span></h2></Rise>
          <Lead className="mx-auto">Four steps, and you see the work at each one, so changes happen early, while they are easy to make.</Lead>
        </div>
        <StepLine steps={s.steps} />
      </section>

      <section className="wrap section-y grid gap-10 max-sm:gap-7 lg:grid-cols-2" aria-labelledby="questions">
        <div className="max-lg:text-center">
          <Rise><h2 id="questions" className="t-section">
            <span className="block">Common</span> <span className="block text-red">questions</span>
          </h2></Rise>
          <Lead className="max-lg:mx-auto">Short answers to what people ask before they start. If yours is not here, send it to us below.</Lead>
        </div>
        <Rise><div className="glass rounded-3xl px-6 py-2 sm:px-8 sm:py-3"><Faq items={[...s.faqs, ...general]} /></div></Rise>
      </section>

      <section className="wrap section-y" aria-labelledby="related">
        <div className="text-center">
          <Rise><h2 id="related" className="t-section">Works well <span className="text-red">with</span></h2></Rise>
          <Lead className="mx-auto">Often planned together with this one. Add them now, or later, once the first is earning its place.</Lead>
        </div>
        <ul className="mx-auto mt-12 grid max-w-5xl gap-4 max-sm:mt-8 max-sm:gap-3 md:grid-cols-2">
          {related.map((r, i) => (
            <Deal key={r.slug} index={i} across={2} className="glass relative flex items-center gap-5 rounded-3xl p-4 sm:gap-6 sm:p-6">
              <ServicePhoto card={r} size="card" />
              <div>
                <h3 className="font-heading text-[1.1875rem] leading-[1.25] sm:text-[1.375rem] sm:leading-[1.2]">
                  {/* The link covers the whole card. */}
                  <Link href={`/services/${r.slug}`} className="[font-weight:inherit] after:absolute after:inset-0 after:rounded-3xl">{r.service.name}</Link>
                </h3>
                <p className="t-text mt-1.5 !leading-[1.6]">{r.line}</p>
                <span aria-hidden className="mt-2.5 inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-red">View details <Arrow /></span>
              </div>
            </Deal>
          ))}
        </ul>
        <Rise className="mt-10 flex justify-center max-sm:mt-7"><PillLink href="/services">View all services</PillLink></Rise>
      </section>

      <QuoteSection service={s.name} />
    </HomeMotion>
  );
}
