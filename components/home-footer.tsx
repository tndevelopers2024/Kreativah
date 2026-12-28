import { Sen } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { Column } from "./footer-column";
import { RiseFromLine } from "./motion";
import { BackToTop } from "./pick-link";

/** Same letters as the home headings, a step lighter at this size. */
const sen = Sen({ subsets: ["latin"], weight: "500", preload: false });

const service = (slug: string) => {
  const s = services.find((x) => x.slug === slug)!;
  return { href: `/services/${slug}`, label: s.name };
};

const columns = [
  {
    id: "footer-services",
    title: "Services",
    links: [service("branding-strategy"), service("website-app-development"), service("social-media-marketing")],
  },
  {
    id: "footer-company",
    title: "Company",
    links: [
      { href: "/#about", label: "About us" },
      { href: "/work", label: "Our work" },
      { href: "/#industries", label: "Industries" },
      { href: "/#quote", label: "Get a quote" },
    ],
  },
  {
    id: "footer-resources",
    title: "Resources",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/#why", label: "Why choose us" },
      { href: "/#questions", label: "Common questions" },
    ],
  },
];

const linkStyle = "block py-1 t-nav leading-normal text-ash transition-colors hover:text-black";

/** The home page footer: a short introduction, three columns of links and the name set as wide as the page. */
export function HomeFooter() {
  return (
    <footer>
      <div className="wrap grid pt-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-x-10 lg:pt-[5.5rem]">
        <div className="flex flex-col items-start pb-8 lg:pb-0">
          <Image src="/brand/logo.svg" alt={site.name} width={704} height={450} className="h-auto w-32" />
          <p className="t-text mt-4 max-w-[16rem] leading-[1.75]">We design brands, build websites and run the campaigns that bring customers to them.</p>
          <p className="mt-5 flex items-center gap-2 text-xs text-ash">
            <span aria-hidden className="size-2 rounded-full bg-[#22c55e]" />
            Open for quote requests
          </p>
          {(site.email || site.phone || site.address || site.social.length > 0) && (
            <div className="mt-4 flex flex-col items-start gap-1">
              {site.email && <a className="link t-link" href={`mailto:${site.email}`}>{site.email}</a>}
              {site.phone && <a className="link t-link" href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>}
              {site.address && <address className="t-text not-italic">{site.address}</address>}
              {site.social.map((x) => (
                <a key={x.href} className="link t-link" href={x.href}>{x.label}</a>
              ))}
            </div>
          )}
        </div>
        {columns.map((c) => (
          <Column key={c.id} id={c.id} title={c.title}>
            <ul className="flex flex-col items-start gap-[0.21875rem] lg:mt-3.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkStyle}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </Column>
        ))}
      </div>

      <div className="wrap">
        {/* The name fills the width in any font and climbs up from the line below. */}
        <div className="overflow-hidden border-b border-black/10 pt-10 lg:pt-16">
          <RiseFromLine>
            <svg aria-hidden viewBox="0 0 1000 228" className={`block h-auto w-full select-none ${sen.className}`}>
              {/* Stretched upwards: taller letters in the same width. */}
              <text x="-20" y="197" transform="scale(1 1.15)" fontSize="219" textLength="1029" lengthAdjust="spacingAndGlyphs" fill="var(--color-black)">
                Kreativ<tspan fill="var(--color-red)">ah</tspan>
              </text>
            </svg>
          </RiseFromLine>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6">
          <p className="t-note">© 2026 Kreativah · Digital marketing agency</p>
          <div className="flex flex-wrap items-center gap-x-6 t-note">
            <Link href="/privacy" className="inline-block py-1 hover:text-black">Privacy</Link>
            <Link href="/terms" className="inline-block py-1 hover:text-black">Terms</Link>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
