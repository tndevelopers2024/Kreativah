import type { Metadata } from "next";
import Link from "next/link";
import { PillLink } from "@/components/button";
import { LostLens } from "@/components/lost-lens";
import { HomeMotion } from "@/components/motion";

export const metadata: Metadata = { title: "Page not found" };

const places = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Get a quote" },
];

export default function NotFound() {
  return (
    // HomeMotion also gives this page the home page's header and footer sizes.
    <HomeMotion>
      <noscript>
        <style>{`[data-motion]{transform:none!important}`}</style>
      </noscript>
      <section aria-labelledby="lost" className="px-3 pt-[5.25rem] pb-3 sm:px-6 sm:pb-6 lg:pt-24">
        <div className="flex min-h-[max(34rem,calc(100svh-6rem))] lg:min-h-[max(34rem,calc(100svh-7.5rem))] flex-col overflow-hidden rounded-2xl bg-red text-center text-white">
          <div className="flex flex-1 flex-col items-center justify-center px-5 py-10">
            <LostLens />
            <h1 id="lost" className="t-section mt-4">Nothing here yet.</h1>
            <p className="mt-3 text-[0.9375rem]"><span className="block">We could not find that page.</span> <span className="block">Pick where you want to go.</span></p>
            <div className="mt-7"><PillLink href="/" tone="white">Go to the home page</PillLink></div>
          </div>
          <nav aria-label="Main pages">
            <ul className="grid grid-cols-2 gap-px border-t border-white/30 bg-white/30 sm:grid-cols-4">
              {places.map((p) => (
                <li key={p.href} className="bg-red">
                  <Link href={p.href} className="block py-5 font-heading text-lg -outline-offset-3 transition-colors hover:bg-black">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </HomeMotion>
  );
}
