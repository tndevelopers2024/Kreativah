import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon, serviceIcon } from "@/components/icons";
import { Deal, DriftPhoto, HomeMotion, Rise } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { QuoteSection } from "@/components/quote-section";
import { industries } from "@/lib/industries";
import { getService } from "@/lib/services";

export const metadata: Metadata = {
  title: "Industries",
  description: "How we plan marketing for retail, food, healthcare, education, construction, manufacturing, hotels and professional services.",
};

export default function IndustriesPage() {
  return (
    <HomeMotion>
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}"}</style></noscript>

      <PageHero title="What business are you in?" lead="A hospital and a sweet shop should not get the same marketing plan. We start from how people choose." />

      {/* The answers. Each one goes to its own part of the page. On phones it is a row to swipe. */}
      <nav aria-label="Choose your business" className="wrap">
        <ul className="flex gap-2 max-sm:-mx-5 max-sm:snap-x max-sm:scroll-px-5 max-sm:overflow-x-auto max-sm:overflow-y-hidden max-sm:px-5 max-sm:pb-2 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-4 sm:gap-x-4 sm:gap-y-8 lg:grid-cols-8 lg:gap-x-3 xl:gap-x-5">
          {industries.map((ind, i) => (
            // Every second one sits lower, like the services on the home page.
            <Deal key={ind.slug} index={i} across={8} className={`shrink-0 text-center max-sm:w-[6.5rem] max-sm:snap-start ${i % 2 ? "lg:pt-12" : "lg:pb-12"}`}>
              <a href={`#${ind.slug}`} className="block rounded-2xl hover:text-red">
                <span className="mx-auto block aspect-square w-full max-w-24 rounded-full bg-paper p-1 sm:max-w-32 sm:p-1.5 xl:max-w-36">
                  <span className="relative block size-full overflow-hidden rounded-full">
                    <Image src={ind.photo} alt="" fill loading="eager" placeholder="blur" sizes="160px" className={`object-cover ${ind.focus}`} />
                  </span>
                </span>
                <span className="mx-auto mt-2.5 block max-w-[9rem] font-heading text-[0.8125rem] leading-[1.25] text-balance sm:mt-3 sm:text-[1rem] lg:max-xl:text-[0.8125rem]">{ind.name}</span>
              </a>
            </Deal>
          ))}
        </ul>
      </nav>

      <div className="wrap flex flex-col gap-10 py-14 sm:gap-14 lg:gap-20 lg:py-24">
        {industries.map((ind, i) => (
          <section key={ind.slug} id={ind.slug} aria-labelledby={`${ind.slug}-title`} className="grid items-center lg:grid-cols-12">
            {/* The photo and the card swap sides from one row to the next. On small screens the card lies over the foot of the photo. */}
            <DriftPhoto
              src={ind.photo}
              alt=""
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={`aspect-[3/2] w-full lg:col-span-7 lg:row-start-1 lg:aspect-[16/10] ${i % 2 ? "lg:col-start-6" : "lg:col-start-1"}`}
            />
            <Rise className={`relative z-10 mx-3 -mt-14 rounded-3xl frost p-6 sm:mx-8 sm:p-8 lg:col-span-6 lg:row-start-1 lg:m-0 lg:p-10 ${i % 2 ? "lg:col-start-1" : "lg:col-start-7"}`}>
              <h2 id={`${ind.slug}-title`} className="font-heading text-[1.625rem] leading-[1.12] tracking-[-0.028em] sm:text-[clamp(2rem,3.4vw,3rem)]">{ind.name}</h2>
              <p className="t-lead mt-3 max-w-[44ch] max-sm:!leading-[1.65] sm:mt-4">{ind.need}</p>
              <p className="mt-5 text-[0.8125rem] text-ash sm:mt-6">Where we usually start</p>
              <ul className="mt-2.5 flex flex-wrap gap-2 sm:mt-3">
                {ind.start.map((slug) => (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} className="flex items-center gap-2 rounded-full border border-ink/10 bg-card px-4 py-2 text-[0.8125rem] hover:border-red hover:text-red">
                      <Icon name={serviceIcon[slug]} className="size-4 text-red" />
                      {getService(slug)?.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </Rise>
          </section>
        ))}
      </div>

      <QuoteSection />
    </HomeMotion>
  );
}
