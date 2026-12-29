import Link from "next/link";
import { About } from "@/components/about";
import { Banner } from "@/components/banner";
import { ButtonLink, PillLink } from "@/components/button";
import { Channels } from "@/components/channels";
import { Faq } from "@/components/faq";
import { FromBlog } from "@/components/from-blog";
import { HowItWorks } from "@/components/how-it-works";
import { IndustryPhotos } from "@/components/industry-photos";
import { Journey } from "@/components/journey";
import { Lead } from "@/components/lead";
import { DriftPhoto, FocusWords, HomeMotion, Rise } from "@/components/motion";
import { OurWork } from "@/components/our-work";
import { OneShoot } from "@/components/one-shoot";
import { QuoteSection } from "@/components/quote-section";
import { Report } from "@/components/report";
import { ServiceLine } from "@/components/service-line";
import { Testimonials } from "@/components/testimonials";
import { WhyUs } from "@/components/why-us";
import planning from "@/images/planning.jpg";
import { promises } from "@/lib/promises";
import { questions } from "@/lib/questions";
import { getService } from "@/lib/services";

// Hidden for now. Set to true to show them again.
// "Which of these sounds like you?"
const showStarts: boolean = false;
// The phone screens, "How customers find you now".
const showJourney: boolean = false;
// "What you can hold us to" and "How a project runs". The steps also show in "How it works".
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

export default function Home() {
  return (
    <HomeMotion className="[--glow:color-mix(in_srgb,var(--color-red)_24%,transparent)]">
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}"}</style></noscript>
      <Banner />

      <Channels />

      {showJourney && <Journey />}

      <section className="wrap section-y text-center" aria-labelledby="services">
        <Rise><h2 id="services" className="t-section">
          Eight services, one <span className="text-red">team</span>
        </h2></Rise>
        <Lead className="mx-auto">Branding, websites, search, social media and ads, planned together. Take one service or take several.</Lead>
        <div className="mt-14 max-sm:mt-9"><ServiceLine /></div>
        <Rise className="mt-12 flex justify-center max-sm:mt-6">
          <PillLink href="/services">View all services</PillLink>
        </Rise>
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

      {/* What we do, the proof, who we are, whether it is for you, how it goes, then the questions. */}
      <OurWork />

      <OneShoot />

      <About />

      <WhyUs />

      <section aria-labelledby="industries">
        <IndustryPhotos>
          <Rise><h2 id="industries" className="t-section">
            What business are you <span className="text-red">in?</span>
          </h2></Rise>
          <Lead className="mx-auto">A hospital and a sweet shop should not get the same marketing plan. We start from how people choose.</Lead>
        </IndustryPhotos>
      </section>

      {showPromisesAndProcess && (
        <>
          <section aria-labelledby="promises-report">
            <div className="wrap grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-20 lg:py-16">
              <div>
                <Rise><h2 id="promises-report" className="t-section">
                  <span className="block">What you can</span> <span className="block">hold us <span className="text-red">to</span></span>
                </h2></Rise>
                <dl className="mt-10 flex flex-col gap-9">
                  {promises.map((p, i) => (
                    <Rise key={p.title} delay={i * 0.08}>
                      <dt className="t-card">{p.title}</dt>
                      <dd className="t-text mt-2 max-w-[38ch]">{p.text}</dd>
                    </Rise>
                  ))}
                </dl>
              </div>
              <Rise><Report /></Rise>
            </div>
          </section>

          <section aria-labelledby="process">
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

      <section aria-labelledby="how">
        <HowItWorks steps={steps}>
          <Rise><h2 id="how" className="t-section">
            How it <span className="text-red">works</span>
          </h2></Rise>
          <Lead className="mx-auto">Four steps, and you know the scope, the timeline and the price before any work starts.</Lead>
        </HowItWorks>
      </section>

      <Testimonials />

      <FromBlog />

      <section className="wrap section-y grid gap-10 max-sm:gap-7 lg:grid-cols-2" aria-labelledby="questions">
        <div className="max-lg:text-center">
          <Rise><h2 id="questions" className="t-section">
            <span className="block">Questions</span> <span className="block">people ask <span className="text-red">first</span></span>
          </h2></Rise>
          <Lead className="max-lg:mx-auto">The things worth knowing before you start, answered plainly, so you know what to ask us about next.</Lead>
        </div>
        <Rise>
          <div className="glass rounded-3xl px-6 py-2 sm:px-8 sm:py-3"><Faq items={questions} /></div>
          <p className="t-text mt-6 max-lg:text-center max-sm:mt-3">Have a different question? <a href="#quote" className="link t-link inline-block py-1 text-ink max-sm:py-3">Ask us</a>.</p>
        </Rise>
      </section>

      <QuoteSection />
    </HomeMotion>
  );
}
