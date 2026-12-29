"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { industries } from "@/lib/industries";
import { Rise, usePinned, useSoft } from "./motion";

/**
 * A gallery that travels sideways. On wide screens the section holds still and scrolling down moves it;
 * elsewhere it is an ordinary row to swipe.
 */
export function IndustryPhotos({ children }: { children: React.ReactNode }) {
  const pinned = usePinned();
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);
  const progress = useSoft(useScroll({ target: section, offset: ["start start", "end end"] }).scrollYProgress);
  const x = useTransform(progress, (p) => -p * distance);

  // How far the row has to move for its last card to arrive.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - el.clientWidth));
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={section} style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}>
      <div className={pinned ? "sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-20" : "section-y"}>
        <div className="wrap text-center">{children}</div>

        <motion.ul
          ref={track}
          style={{ x: pinned ? x : 0 }}
          // Keyboard focus on a card that is off screen scrolls the page to bring it in.
          onFocus={(e) => {
            if (!pinned || !section.current) return;
            const card = (e.target as HTMLElement).closest("li");
            const i = card ? Array.from(card.parentElement!.children).indexOf(card) : 0;
            const start = section.current.getBoundingClientRect().top + window.scrollY;
            window.scrollTo(0, start + (distance * i) / (industries.length - 1));
          }}
          className={`flex gap-5 ${pinned ? "mt-[min(2.5rem,3.5svh)]" : "mt-10"} px-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-94rem)/2+3.5rem))] pb-4 ${pinned ? "" : "snap-x snap-mandatory scroll-px-[clamp(1.25rem,4vw,3.5rem)] overflow-x-auto overflow-y-hidden"}`}
        >
          {industries.map((ind, i) => (
            <Rise as="li" key={ind.slug} className={`w-[min(23rem,78vw)] shrink-0 snap-start lg:w-[min(23rem,calc(56svh-9rem))] ${i % 2 ? "lg:mt-10" : "lg:mb-10"}`}>
              <Link href={`/industries#${ind.slug}`} className="block">
                <span className="relative block aspect-square overflow-hidden rounded-2xl bg-mist">
                  <Image src={ind.photo} alt="" fill placeholder="blur" sizes="(min-width: 640px) 370px, 80vw" className={`object-cover ${ind.focus}`} />
                </span>
                <span className="mt-4 flex items-baseline gap-3">
                  <span aria-hidden className="font-mono text-[0.75rem] text-red">0{i + 1}</span>
                  <span className="font-heading text-[1.375rem] leading-tight">{ind.name}</span>
                </span>
                <span className="t-text mt-1.5 block">{ind.need}</span>
              </Link>
            </Rise>
          ))}
        </motion.ul>

        {/* How far along the row is. */}
        {pinned && (
          <div aria-hidden className="mx-auto mt-4 h-0.5 w-40 overflow-hidden rounded-full bg-ink/10">
            <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-red" />
          </div>
        )}
      </div>
    </div>
  );
}
