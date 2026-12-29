import Link from "next/link";
import photo from "@/images/planning.jpg";
import { aims } from "@/lib/aims";
import { PillLink } from "./button";
import { Icon } from "./icons";
import { Lead } from "./lead";
import { DriftPhoto, Rise } from "./motion";

/** A short introduction on the left and a large photo on the right, with the three aims on a bar of glass lying across both. */
export function About() {
  return (
    <section className="wrap section-y" aria-labelledby="about">
      <div className="relative">
        <div className="grid gap-10 xl:grid-cols-12 xl:items-center xl:gap-12">
          {/* The space below keeps the words clear of the bar. */}
          <div className="max-xl:text-center xl:col-span-5 xl:pb-44">
            <Rise><h2 id="about" className="t-section">
              About <span className="text-red">Kreativah</span>
            </h2></Rise>
            <Lead className="max-xl:mx-auto">Kreativah is a digital marketing agency. We help businesses get found online and look worth choosing.</Lead>
            <Lead className="max-xl:mx-auto">One team plans your branding, website, social media and ads together, so you explain your business only once. You get the price in writing before any work starts, and plain reports on the enquiries that come in.</Lead>
            <Rise delay={0.16} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 max-sm:mt-6 max-xl:justify-center">
              <PillLink href="#quote">Get a quote</PillLink>
              <Link href="/about" className="link text-[0.875rem] max-sm:py-3">More about us</Link>
            </Rise>
          </div>
          <DriftPhoto
            src={photo}
            alt="Two people going through a plan at a table, one of them taking notes"
            sizes="(min-width: 1280px) 58vw, 100vw"
            className="aspect-square w-full sm:aspect-[16/10] xl:col-span-7 xl:aspect-auto xl:min-h-[clamp(32rem,44vw,40rem)] xl:self-stretch"
          />
        </div>

        <Rise delay={0.12} className="relative z-10 mx-3 -mt-24 sm:mx-6 sm:-mt-16 xl:absolute xl:right-10 xl:bottom-10 xl:left-0 xl:m-0">
          <ul className="grid divide-y divide-ink/10 rounded-3xl frost px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-0 sm:py-7">
            {aims.map((a) => (
              <li key={a.t} className="flex items-center gap-4 py-5 sm:flex-col sm:items-start sm:px-6 sm:py-0 lg:flex-row lg:items-center lg:px-5 xl:px-8">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-red text-white">
                  <Icon name={a.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="font-heading text-[1.1875rem] leading-snug">{a.t}</h3>
                  <p className="t-text mt-0.5 !leading-[1.6]">{a.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </Rise>
      </div>
    </section>
  );
}
