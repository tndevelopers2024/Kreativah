"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";
import { Arrow, CallIcon } from "./icons";

const round = "grid size-10 cursor-pointer place-items-center lg:size-11 rounded-full shadow-[0_10px_24px_-10px_#00000080]";

/**
 * WhatsApp and call buttons that stay in the bottom corner, and a back to top button once the page has moved.
 * All three wait until then, so the opening of every page stays clear.
 * A number left empty in lib/site.ts hides its button on the live site. The local preview still shows it,
 * leading to the contact page, so the layout can be checked.
 */
export function FloatButtons() {
  const [down, setDown] = useState(false);
  const [reading, setReading] = useState(false);
  const lenis = useLenis((l) => {
    setDown(l.scroll > 600);
    if (l.direction) setReading(l.direction > 0);
  });
  const preview = process.env.NODE_ENV !== "production";
  // On phones the buttons lie over the words, so only one stays while reading down. The others return on the way up.
  const aside = reading ? "max-sm:invisible max-sm:translate-x-3 max-sm:opacity-0" : "";

  const contacts = [
    {
      label: "Message us on WhatsApp",
      href: site.whatsapp && `https://wa.me/${site.whatsapp}`,
      colour: "bg-[#1faf54] text-white",
      icon: (
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="size-5">
          <path d="M3.5 20.5 5 16a8.8 8.8 0 1 1 3.2 3.1Z" />
          <path fill="currentColor" stroke="none" d="M9 7.5c.5 0 .7 0 .9.5l.8 1.9c.1.3 0 .5-.2.8l-.5.6c.8 1.5 2 2.6 3.5 3.3l.6-.7c.2-.3.5-.3.8-.2l1.8.9c.3.1.4.3.4.5 0 1-.9 2-2 2.1-1.2.2-3.4-.3-5.4-2.3S7.4 10.9 7.6 9.6c.1-1 .8-2.1 1.4-2.1z" />
        </svg>
      ),
    },
    {
      label: "Call us",
      href: site.phone && `tel:${site.phone.replace(/[^+\d]/g, "")}`,
      colour: "bg-red text-white",
      icon: <CallIcon className="size-[1.125rem]" />,
    },
  ].filter((c) => c.href || preview);

  return (
    <div inert={!down} className={`fixed right-4 bottom-4 z-40 flex flex-col gap-2 transition duration-300 lg:right-6 lg:bottom-6 ${down ? "" : "translate-y-3 opacity-0"}`}>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
        className={`${round} bg-ink text-base text-paper transition-all duration-300 ${aside}`}
      >
        <Arrow className="-rotate-90" />
      </button>
      {contacts.map((c, i) => {
        // The first contact is the one that stays, in the corner.
        const place = `transition-all duration-300 ${i === 0 ? "max-sm:order-last" : ""} ${i > 0 ? aside : ""}`;
        return c.href ? (
          <a key={c.label} href={c.href} aria-label={c.label} title={c.label} className={`${round} ${c.colour} ${place}`} {...(c.href.startsWith("https") && { target: "_blank", rel: "noopener" })}>
            {c.icon}
          </a>
        ) : (
          <Link key={c.label} href="/contact" aria-label={c.label} title={`${c.label} (add the number in lib/site.ts)`} className={`${round} ${c.colour} ${place}`}>
            {c.icon}
          </Link>
        );
      })}
    </div>
  );
}
