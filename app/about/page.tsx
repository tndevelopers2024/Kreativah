import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PillLink } from "@/components/button";
import { Icon } from "@/components/icons";
import { Lead } from "@/components/lead";
import { Deal, FocusWords, HomeMotion, Rise } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { Promises } from "@/components/promises";
import { QuoteSection } from "@/components/quote-section";
import { WhyUs } from "@/components/why-us";
import planning from "@/images/planning.jpg";
import { aims } from "@/lib/aims";
import { getService } from "@/lib/services";

export const metadata: Metadata = {
  title: "About",
  description: "Kreativah is a digital marketing agency. We help businesses get found online and look worth choosing.",
};

export default function AboutPage() {
  return (
    <HomeMotion>
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}"}</style></noscript>

      <PageHero
        title="About Kreativah"
        lead="Kreativah is a digital marketing agency. We help businesses get found online and look worth choosing."
        photo={planning}
        focus="object-[60%_35%]"
      >
        <PillLink href="#quote">Get a quote</PillLink>
      </PageHero>

      <div className="wrap section-y text-center">
        <FocusWords text="One team for your brand, website and campaigns, so you explain your business only once." className="mx-auto max-w-[24ch] font-heading text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.25] tracking-[-0.025em] text-balance" />
      </div>

      <section className="wrap section-y" aria-labelledby="aims">
        <div className="text-center">
          <Rise><h2 id="aims" className="t-section">What we work <span className="text-red">towards</span></h2></Rise>
          <Lead className="mx-auto">Three things every piece of work is for. If an idea does not help with one of them, we leave it out.</Lead>
        </div>
        <ul className="mt-12 grid gap-4 max-sm:mt-8 max-sm:gap-3 md:grid-cols-3">
          {aims.map((a, i) => (
            <Deal key={a.t} index={i} className="glass grid grid-cols-[6.5rem_1fr] items-start gap-x-4 rounded-3xl p-3 sm:max-md:grid-cols-[12rem_1fr] sm:max-md:gap-x-7 md:flex md:flex-col">
              <span className="relative block w-full">
                <span className="relative block aspect-square overflow-hidden rounded-2xl md:aspect-[4/3]">
                  <Image src={a.photo} alt="" fill placeholder="blur" sizes="(min-width: 768px) 33vw, 200px" className={`object-cover ${a.focus}`} />
                </span>
                <span aria-hidden className="absolute -right-1.5 -bottom-1.5 grid size-10 place-items-center rounded-full border-[3px] border-card bg-red text-white md:right-auto md:-bottom-8 md:left-4 md:size-16 md:border-[5px]">
                  <Icon name={a.icon} className="size-4 md:size-6" />
                </span>
              </span>
              <div className="py-1.5 sm:max-md:self-center md:px-4 md:pt-11 md:pb-4">
                <h3 className="font-heading text-[1.25rem] leading-[1.2] md:text-[1.625rem]">{a.t}</h3>
                <p className="t-text mt-1 !leading-[1.6] md:mt-1.5">{a.d}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5 md:mt-5 md:gap-2">
                  {a.services.map((slug) => (
                    <li key={slug}>
                      <Link href={`/services/${slug}`} className="block rounded-full border border-ink/10 bg-card px-3 py-1.5 text-[0.75rem] leading-snug hover:border-red hover:text-red md:px-3.5 md:text-[0.8125rem]">{getService(slug)?.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Deal>
          ))}
        </ul>
      </section>

      <Promises />

      <WhyUs />

      <QuoteSection />
    </HomeMotion>
  );
}
