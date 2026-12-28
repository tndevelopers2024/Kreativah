import Link from "next/link";
import { About } from "@/components/about";
import { Banner } from "@/components/banner";
import { ButtonLink } from "@/components/button";
import { Channels } from "@/components/channels";
import { Faq } from "@/components/faq";
import { IndustryPhotos } from "@/components/industry-photos";
import { Journey } from "@/components/journey";
import { Lead } from "@/components/lead";
import { DriftPhoto, FocusWords, HomeMotion, Rise } from "@/components/motion";
import { OneShoot } from "@/components/one-shoot";
import { QuoteSection } from "@/components/quote-section";
import { Report } from "@/components/report";
import { ServiceTiles } from "@/components/service-tiles";
import { Testimonials } from "@/components/testimonials";
import { WhyUs } from "@/components/why-us";
import planning from "@/images/planning.jpg";
import { questions } from "@/lib/questions";
import { getService } from "@/lib/services";

// Hidden for now. Set to true to show them again.
// "Which of these sounds like you?"
const showStarts: boolean = false;
// The phone screens, "How customers find you now".
const showJourney: boolean = false;
// "What you can hold us to" and "How a project runs".
const showPromisesAndProcess: boolean = false;

const starts = [
  { say: "We are opening a new business.", go: ["branding-strategy", "website-app-development"] },
  { say: "People search, but they find our competitors.", go: ["seo-ai-search", "content-email-whatsapp"] },
  { say: "We need enquiries soon.", go: ["paid-advertising", "website-app-development"] },
  { say: "We post often and nobody responds.", go: ["social-media-marketing", "video-photo-production"] },
  { say: "Everything we print looks different.", go: ["branding-strategy", "graphic-design"] },
];

const steps = [
  { t: "Talk", d: "Tell us what you sell and what is not working, by phone or in person. You do not need a finished brief." },
  { t: "Plan", d: "You get a written plan with scope, timeline and price. Work starts when you approve it." },
  { t: "Make", d: "You see the work in stages, so changes happen early, while they are still easy to make." },
  { t: "Improve", d: "Once it is live, we report on enquiries and sales, then fix what is not working." },
];

const promises = [
  { t: "You own everything", d: "Domain, ad accounts, design files and pages are set up in your name." },
  { t: "You see real numbers", d: "Reports cover enquiries and sales, including what did not work." },
  { t: "You explain it once", d: "One team handles brand, web and campaigns, so nothing gets lost between suppliers." },
];

export default function Home() {
  return (
    <HomeMotion>
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}[data-night]{display:none}header{background:var(--color-black)!important}"}</style></noscript>
      <Banner />

      <Channels />

      {showJourney && <Journey />}

      <section className="section-y" aria-labelledby="services">
        <div className="wrap pb-10 lg:pb-14">
          <Rise><h2 id="services" className="t-section">
            <span className="block">Eight services,</span> <span className="block">one <span className="text-red">team</span></span>
          </h2></Rise>
          <Lead>Branding, websites, search, social media and ads, planned together. Take one service or take several.</Lead>
        </div>
        <div className="wrap">
          <ServiceTiles />
        </div>
      </section>

      {showStarts && (
        <section className="wrap grid gap-10 py-12 lg:grid-cols-2 lg:py-16" aria-labelledby="start">
          <Rise><h2 id="start" className="t-section">
            <span className="block">Which of these</span> <span className="block">sounds like <span className="text-red">you?</span></span>
          </h2></Rise>
          <ul className="flex flex-col gap-9">
            {starts.map((s) => (
              <li key={s.say}>
                <FocusWords text={s.say} className="t-quote" />
                <Rise as="p" delay={0.2} className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                  {s.go.map((slug) => (
                    <Link key={slug} href="/#services" className="link t-link -my-1 py-1">{getService(slug)?.name}</Link>
                  ))}
                </Rise>
              </li>
            ))}
          </ul>
        </section>
      )}

      <OneShoot />

      <section className="section-y" aria-labelledby="industries">
        <div className="wrap pb-10 lg:pb-14">
          <Rise><h2 id="industries" className="t-section">
            <span className="block">What business</span> <span className="block">are you <span className="text-red">in?</span></span>
          </h2></Rise>
          <Lead>A hospital and a sweet shop should not get the same marketing plan. We start from how people choose.</Lead>
        </div>
        <IndustryPhotos />
      </section>

      {showPromisesAndProcess && (
        <>
          <section className="bg-mist" aria-labelledby="promises">
            <div className="wrap grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-20 lg:py-16">
              <div>
                <Rise><h2 id="promises" className="t-section">
                  <span className="block">What you can</span> <span className="block">hold us <span className="text-red">to</span></span>
                </h2></Rise>
                <dl className="mt-10 flex flex-col gap-9">
                  {promises.map((p, i) => (
                    <Rise key={p.t} delay={i * 0.08}>
                      <dt className="t-card">{p.t}</dt>
                      <dd className="t-text mt-2 max-w-[38ch]">{p.d}</dd>
                    </Rise>
                  ))}
                </dl>
              </div>
              <Rise><Report /></Rise>
            </div>
          </section>

          <section className="bg-mist" aria-labelledby="process">
            <div className="wrap grid gap-12 py-12 lg:grid-cols-2 lg:gap-20 lg:py-16">
              <DriftPhoto src={planning} alt="Two people going through a plan at a table, one of them taking notes" sizes="(min-width: 1024px) 800px, 100vw" className="aspect-[3/2] lg:order-2 lg:aspect-auto" />
              <div>
                <Rise><h2 id="process" className="t-section">
                  <span className="block">How a</span> <span className="block">project <span className="text-red">runs</span></span>
                </h2></Rise>
                <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
                  {steps.map((s, i) => (
                    <Rise as="li" key={s.t} delay={i * 0.08}>
                      <h3 className="t-item"><span className="t-number">{i + 1}.</span> {s.t}</h3>
                      <p className="t-text mt-2">{s.d}</p>
                    </Rise>
                  ))}
                </ol>
                <div className="mt-12"><ButtonLink href="#quote">Get a quote</ButtonLink></div>
              </div>
            </div>
          </section>
        </>
      )}

      <WhyUs />

      <About />

      <Testimonials />

      <section className="wrap section-y grid gap-10 lg:grid-cols-2" aria-labelledby="questions">
        <div>
          <Rise><h2 id="questions" className="t-section">
            <span className="block">Questions</span> <span className="block">people ask <span className="text-red">first</span></span>
          </h2></Rise>
          <Lead>The things worth knowing before you start, answered plainly, so you know what to ask us about next.</Lead>
        </div>
        <Rise>
          <Faq items={questions} />
          <p className="t-text mt-10">Have a different question? <a href="#quote" className="link t-link inline-block py-1 text-black">Ask us</a>.</p>
        </Rise>
      </section>

      <QuoteSection />
    </HomeMotion>
  );
}
