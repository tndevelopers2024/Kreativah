"use client";

// Adapted from Hover Stack by Hyperiux (https://vault.hyperiux.com).

import { useInView } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { Deal } from "../motion";

/** With an image, the card is a photo with its title, a short note and the text underneath. */
export type StackCard = { title: string; text: string; note?: string; image?: StaticImageData | string; alt?: string };

/** The lean of each card, in degrees, and the colours, taken in turn. */
const lean = [-7, 4, -3, 5, -4];
const colours = ["bg-white text-black dark:bg-ink", "bg-black text-white dark:bg-card", "bg-red text-white"];

/**
 * Card size, how far each card starts after the one before, and how far the others step aside from the raised one.
 * Five cards, moved aside, have to fit a 1280px screen.
 */
const sizes = {
  normal: { width: 280, height: 360, step: 190, push: 100 },
  large: { width: 320, height: 484, step: 200, push: 60 },
};

/** Runs to both edges of the screen, with the first and last card lined up with the page. */
const row = "max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3 max-sm:overflow-x-auto max-sm:overflow-y-hidden max-sm:px-5 max-sm:py-2 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden";

// The fan needs a mouse to open it and a wide screen to hold it. Everywhere else the cards are a plain grid.
const WIDE = "(min-width: 1280px) and (hover: hover) and (pointer: fine)";

function watchWide(change: () => void) {
  const media = window.matchMedia(WIDE);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}

/**
 * A pile of cards that fans out when it is scrolled to. Pointing at one, or tabbing to it, raises it and moves the others aside.
 * With `swipe`, phones get one row to swipe along instead of a tall column.
 */
export function HoverStack({ cards, size = "normal", swipe = false }: { cards: StackCard[]; size?: keyof typeof sizes; swipe?: boolean }) {
  const { width, height, step, push } = sizes[size];
  // The width of a card that the next one does not cover.
  const clear = step - 36;
  const fan = useSyncExternalStore(watchWide, () => window.matchMedia(WIDE).matches, () => false);
  const [active, setActive] = useState<number | null>(null);
  const box = useRef<HTMLUListElement>(null);
  const open = useInView(box, { once: true, amount: 0.5 });
  // Five cards of words leave a gap at the end of the grid, whether it is two or three across. The last one fills it.
  const last = cards.length % 6 === 5 && !cards[0].image ? "last:sm:col-span-2" : "";

  return (
    <ul
      ref={box}
      className={fan ? "relative mx-auto" : `grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${swipe ? row : ""}`}
      style={fan ? { width: (cards.length - 1) * step + width, height: height + 40 } : undefined}
    >
      {cards.map((card, i) => {
        const on = active === i;
        const aside = active === null || on ? 0 : i < active ? -push : push;
        const x = open ? i * step + aside : ((cards.length - 1) * step) / 2;
        const inside = card.image ? (
          <>
            <span className={`relative block overflow-hidden rounded-xl ${fan ? "aspect-[4/3] shrink-0" : "aspect-[4/3]"}`}>
              <Image src={card.image} alt={card.alt ?? ""} fill sizes="(min-width: 1280px) 320px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </span>
            <div className="flex flex-1 flex-col justify-between gap-5 px-2 pb-2">
              <div>
                <h3 className={`font-heading leading-[1.15] ${size !== "normal" && fan ? "text-[1.625rem]" : "text-[1.5rem]"} ${fan ? "max-w-[10ch]" : ""}`}>{card.title}</h3>
                {/* In the fan the note stays inside the part of the card that is not covered. */}
                {card.note && <p className="mt-2.5 line-clamp-3 text-[0.8125rem] leading-[1.55] opacity-80" style={fan ? { maxWidth: clear } : undefined}>{card.note}</p>}
              </div>
              <p className="border-t border-current/20 pt-3 text-[0.8125rem] opacity-80">{card.text}</p>
            </div>
          </>
        ) : (
          <>
            <h3 className={`font-heading text-[1.75rem] leading-[1.15] ${fan ? "max-w-[9ch]" : ""}`}>{card.title}</h3>
            <div>
              <p className="text-[0.9375rem] leading-[1.6] opacity-80" style={fan && i < cards.length - 1 ? { maxWidth: clear } : undefined}>{card.text}</p>
              <p aria-hidden className="mt-5 border-t border-current/20 pt-4 text-[0.75rem] font-semibold tracking-[0.16em] tabular-nums">0{i + 1}</p>
            </div>
          </>
        );
        const look = `flex flex-col rounded-2xl border border-ink/10 text-left ${card.image ? "gap-4 p-3" : "justify-between gap-8 p-6"} ${colours[i % colours.length]}`;
        if (!fan) return <Deal key={card.title} index={i} className={`${look} ${last} ${card.image ? "" : "min-h-56"} ${swipe ? "max-sm:w-[17.5rem] max-sm:shrink-0 max-sm:snap-center" : ""}`}>{inside}</Deal>;
        return (
          <li
            key={card.title}
            tabIndex={0}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            className={`${look} absolute top-6 left-0 shadow-[0_20px_40px_-28px_#00000080] transition-transform ease-glide motion-reduce:transition-none ${active === null ? "duration-750" : "duration-550"}`}
            style={{ width, height, transform: `translate(${x}px, ${on ? -24 : 0}px) rotate(${on ? 0 : lean[i % lean.length]}deg)`, zIndex: on ? 20 : i + 1 }}
          >
            {inside}
          </li>
        );
      })}
    </ul>
  );
}
