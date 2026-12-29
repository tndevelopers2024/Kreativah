"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useStill } from "./motion";
import { Rocket } from "./rocket-line";

type Part = { id: string; name: string };

/** A part is being read once its heading is this near to the top of the screen, in pixels. */
const reading = 200;

/** The parts of an article, on wide screens. A rocket comes down the list as fast as the reader gets through the page. */
export function Contents({ parts }: { parts: Part[] }) {
  const list = useRef<HTMLOListElement>(null);
  const [now, setNow] = useState(-1);
  const still = useStill();
  const { scrollY } = useScroll();
  const place = useMotionValue(0);
  const y = useSpring(place, { stiffness: 160, damping: 34, mass: 0.5 });

  const follow = useCallback(() => {
    const names = Array.from(list.current?.children ?? []) as HTMLElement[];
    // Not shown on small screens.
    if (!names[0]?.offsetHeight) return;
    const left = parts.map((p) => (document.getElementById(p.id)?.getBoundingClientRect().top ?? 0) - reading);
    const at = left.findLastIndex((px) => px <= 0);
    const from = Math.max(at, 0);
    const to = Math.min(at + 1, parts.length - 1);
    // How much of this part has gone by, from its heading to the next one.
    const share = to > from ? left[from] / (left[from] - left[to]) : 0;
    const middle = (i: number) => names[i].offsetTop + names[i].offsetHeight / 2 - names[0].offsetHeight / 2;
    place.set(middle(from) + share * (middle(to) - middle(from)));
    setNow(at);
  }, [parts, place]);

  useMotionValueEvent(scrollY, "change", follow);
  useEffect(() => {
    follow();
    window.addEventListener("resize", follow);
    return () => window.removeEventListener("resize", follow);
  }, [follow]);

  return (
    <nav aria-labelledby="contents">
      <h2 id="contents" className="font-heading text-[1.25rem]">In this post</h2>
      <div className="relative mt-4">
        <ol ref={list} className="relative flex flex-col">
          {parts.map((p, i) => (
            <li key={p.id} className="pl-9">
              <a href={`#${p.id}`} aria-current={i === now || undefined} className={`block py-2 text-[0.9375rem] leading-snug text-balance transition-colors duration-300 hover:text-ink ${i === now ? "text-ink" : "text-ash"}`}>{p.name}</a>
            </li>
          ))}
        </ol>
        {/* From the middle of the first name to the middle of the last. */}
        <span aria-hidden className="pointer-events-none absolute inset-y-[1.15rem] left-2.5 w-px bg-ink/15">
          <motion.span className="absolute top-0 -left-px w-[2.5px] rounded-full bg-red" style={{ height: still ? "100%" : y }} />
          {!still && (
            <motion.svg className="absolute top-0 left-0 size-px overflow-visible" fill="none" style={{ y }}>
              <g transform="rotate(90) scale(0.6)"><Rocket /></g>
            </motion.svg>
          )}
        </span>
      </div>
    </nav>
  );
}
