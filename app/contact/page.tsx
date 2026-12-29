import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { DriftPhoto, HomeMotion, Rise } from "@/components/motion";
import { QuoteForm } from "@/components/quote-form";
import meeting from "@/images/professional.jpg";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a quote",
  description: "Tell Kreativah what you need and get a suggested plan and a quote.",
};

const next = [
  { t: "We ask a few questions", d: "What you sell, who buys it and what is not working." },
  { t: "You get a plan", d: "Scope, timeline and price, in writing." },
  { t: "You decide", d: "Work starts only when you approve it." },
];

export default function ContactPage() {
  // Anything left empty in lib/site.ts is not shown.
  const ways = [
    site.whatsapp && { icon: "chat" as const, label: "WhatsApp", text: "Message us", href: `https://wa.me/${site.whatsapp}` },
    site.phone && { icon: "phone" as const, label: "Phone", text: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}` },
    site.email && { icon: "mail" as const, label: "Email", text: site.email, href: `mailto:${site.email}` },
  ].filter((w) => !!w);

  return (
    <HomeMotion>
      {/* Without scripts nothing would bring the hidden parts in. */}
      <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}"}</style></noscript>

      <div className="relative isolate pt-28 lg:pt-36">
        {/* The same soft red light as the other openings. */}
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(60%_80%_at_30%_0%,var(--lamp),transparent)]" />

        {/* On small screens the form comes straight after the words. On wide ones it stands beside everything else. */}
        <div className="wrap grid gap-9 pb-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:pb-24">
          <div className="max-lg:text-center lg:col-span-5">
            <Rise>
              <h1 className="font-heading text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.06] tracking-[-0.035em]">Get a <span className="text-red">quote</span></h1>
            </Rise>
            <Rise delay={0.1}>
              <p className="mt-5 max-w-[31rem] text-[15.5px] leading-[1.8] font-medium text-ash max-lg:mx-auto">Tell us about your business. We will come back with questions, a suggested plan and a quote.</p>
            </Rise>
            {(ways.length > 0 || site.address) && (
              <Rise delay={0.16}>
                <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-4 max-lg:justify-center">
                  {ways.map((w) => (
                    <li key={w.label}>
                      <a href={w.href} className="flex items-center gap-3 text-left hover:text-red">
                        <span aria-hidden className="grid size-11 place-items-center rounded-full bg-red text-white"><Icon name={w.icon} className="size-5" /></span>
                        <span className="leading-tight"><span className="block text-[0.8125rem] text-ash">{w.label}</span> <span className="mt-0.5 block text-[0.9375rem] font-semibold">{w.text}</span></span>
                      </a>
                    </li>
                  ))}
                </ul>
                {site.address && <address className="t-text mt-4 not-italic">{site.address}</address>}
              </Rise>
            )}
          </div>

          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <Rise delay={0.1} className="glass rounded-3xl p-5 sm:p-10"><QuoteForm /></Rise>
            <p className="mt-5 text-center text-[0.8125rem] text-ash">
              See how we handle your details on the <Link href="/privacy" className="link">privacy page</Link>.
            </p>
          </div>

          <section aria-labelledby="next" className="lg:col-span-5">
            <DriftPhoto src={meeting} alt="Two people at a table going through a printed plan" sizes="(min-width: 1024px) 42vw, 100vw" className="aspect-[3/2] w-full" />
            <Rise className="relative z-10 mx-3 -mt-16 rounded-3xl frost px-6 pt-6 pb-2 sm:mx-6 sm:px-8">
              <h2 id="next" className="font-heading text-[1.5rem] leading-[1.2]">What happens next</h2>
              <ol className="mt-2 divide-y divide-ink/10">
                {next.map((n, i) => (
                  <li key={n.t} className="flex items-center gap-4 py-4">
                    <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-red font-heading text-white">{i + 1}</span>
                    <div>
                      <h3 className="font-heading text-[1.125rem] leading-snug">{n.t}</h3>
                      <p className="t-text !leading-[1.55]">{n.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Rise>
          </section>
        </div>
      </div>
    </HomeMotion>
  );
}
