"use client";

import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, wrap, type MotionValue } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow } from "./icons";

export type ReviewCard = { id: string; quote: string; name: string; business: string; photo?: StaticImageData };

/** Slower and softer than the other sections, as these cards are large. */
const turn = { type: "spring", stiffness: 60, damping: 17, mass: 1 } as const;
/** How far apart the cards stand, as a part of one card's width. */
const apart = 0.86;

/** One review. `d` is how many places it stands from the middle: 0 is in front, 1 is the next one on the right. */
function Slide({ card, index, count, copy, pos }: { card: ReviewCard; index: number; count: number; copy: boolean; pos: MotionValue<number> }) {
  const d = useTransform(pos, (p) => (count === 1 ? 0 : wrap(-count / 2, count / 2, index - p)));
  const far = useTransform(d, (v) => Math.abs(v));
  const x = useTransform(d, (v) => `${Math.sign(v) * (Math.min(Math.abs(v), 1) * apart + Math.max(0, Math.abs(v) - 1) * 0.58) * 100}%`);
  const rotateY = useTransform(d, [-1, 0, 1], [24, 0, -24]);
  const scale = useTransform(far, [0, 1, 2], [1, 0.86, 0.72]);
  const opacity = useTransform(far, [0, 2, 2.8], [1, 1, 0]);
  const zIndex = useTransform(far, (v) => 10 - Math.round(v * 2));
  const veil = useTransform(far, [0, 1, 2], [0, 0.5, 0.75]);
  // The photo moves a little less than its card, which gives it depth.
  const slip = useTransform(d, [-1, 0, 1], ["5%", "0%", "-5%"]);
  const initials = card.name.split(" ").map((word) => word[0]).slice(0, 2).join("");

  return (
    <motion.li
      aria-hidden={copy || undefined}
      style={{ x, rotateY, scale, opacity, zIndex, transformPerspective: 1400 }}
      className="relative flex overflow-hidden rounded-3xl border border-ink/8 bg-card shadow-[0_26px_50px_-38px_rgb(0_0_0/0.28)] [grid-area:1/1] max-md:flex-col"
    >
      {card.photo && (
        <div className="relative h-40 shrink-0 overflow-hidden md:h-auto md:w-[42%]">
          <motion.div style={{ x: slip }} className="absolute inset-y-0 -inset-x-[6%]">
            <Image src={card.photo} alt="" fill draggable={false} sizes="(min-width: 768px) 18rem, 78vw" className="object-cover" />
          </motion.div>
        </div>
      )}
      <figure className="flex flex-1 flex-col p-6 text-left md:min-h-[21rem] md:p-6">
        <p aria-hidden className="h-7 font-heading text-[4.25rem] leading-none text-red">“</p>
        <blockquote className="mt-4 mb-6 font-heading text-[1.25rem] leading-[1.35] tracking-[-0.015em] text-pretty md:text-[1.3125rem]">{card.quote}</blockquote>
        <figcaption className="mt-auto flex items-center gap-3 border-t border-ink/8 pt-5">
          <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-red font-heading text-sm text-white">{initials}</span>
          <span>
            <span className="block font-heading text-base leading-snug">{card.name}</span>
            <span className="block text-[0.8125rem] text-ash">{card.business}</span>
          </span>
        </figcaption>
      </figure>
      <motion.span aria-hidden style={{ opacity: veil }} className="pointer-events-none absolute inset-0 bg-paper" />
    </motion.li>
  );
}

/**
 * Reviews on a turning stage: one in front, its neighbours angled back on each side, and round again without an end.
 * It turns by itself, and by dragging, swiping, the arrows or a click on a neighbour. It waits while someone is using it.
 */
export function ReviewSlider({ cards }: { cards: ReviewCard[] }) {
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const seen = useInView(box, { amount: 0.4 });
  const still = useReducedMotion();
  // Kept apart, so that leaving a button does not end the wait while the pointer is still on the cards.
  const [pointed, setPointed] = useState(false);
  const [focused, setFocused] = useState(false);
  const held = pointed || focused;
  const [front, setFront] = useState(0);

  // Going round needs a few cards on the stage, so a short list is repeated. The copies are not read out.
  const copies = cards.length > 1 ? Math.ceil(6 / cards.length) : 1;
  const stage = Array.from({ length: copies }, () => cards).flat();

  const pos = useMotionValue(0);
  const aim = useRef(0);
  const run = useRef<{ stop: () => void } | null>(null);
  const drag = useRef<{ x: number; from: number; last: number; time: number; speed: number; moved: boolean } | null>(null);
  useMotionValueEvent(pos, "change", (p) => setFront(wrap(0, cards.length, Math.round(p))));

  const go = useCallback(
    (to: number) => {
      run.current?.stop();
      aim.current = to;
      if (still) pos.set(to);
      else run.current = animate(pos, to, turn);
    },
    [pos, still],
  );
  const move = useCallback((by: number) => go(Math.round(aim.current) + by), [go]);
  useEffect(() => () => run.current?.stop(), []);

  useEffect(() => {
    if (!seen || held || still || cards.length < 2) return;
    const timer = setInterval(() => move(1), 5000);
    return () => clearInterval(timer);
  }, [seen, held, still, move, cards.length]);

  /** How far a finger has to travel to bring the next card to the front. */
  const step = () => (list.current?.offsetWidth ?? 600) * apart;

  // A sideways swipe on a trackpad turns the stage too. Up and down is left to the page.
  useEffect(() => {
    const el = box.current;
    if (!el || cards.length < 2) return;
    let rest: ReturnType<typeof setTimeout>;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      run.current?.stop();
      pos.set(pos.get() + e.deltaX / step());
      clearTimeout(rest);
      rest = setTimeout(() => go(Math.round(pos.get())), 120);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      clearTimeout(rest);
      el.removeEventListener("wheel", wheel);
    };
  }, [cards.length, go, pos]);

  function release(e: React.PointerEvent) {
    const now = drag.current;
    drag.current = null;
    if (!now) return;
    if (!now.moved) {
      // A plain click: on a neighbour it comes to the front, on the front card nothing happens.
      const r = list.current!.getBoundingClientRect();
      const side = e.type === "pointercancel" ? 0 : e.clientX < r.left ? -1 : e.clientX > r.right ? 1 : 0;
      go(Math.round(now.from) + side);
      return;
    }
    // A quick flick carries on to the next card, even if it was short.
    const flick = performance.now() - now.time < 100 ? (-now.speed * 180) / step() : 0;
    const to = Math.round(pos.get() + flick);
    go(Math.max(Math.round(now.from) - 2, Math.min(Math.round(now.from) + 2, to)));
  }

  return (
    <div ref={box} onPointerEnter={(e) => e.pointerType === "mouse" && setPointed(true)} onPointerLeave={() => setPointed(false)} onFocus={(e) => setFocused(e.target.matches(":focus-visible"))} onBlur={() => setFocused(false)}>
      <div
        className={`touch-pan-y overflow-hidden pt-10 pb-14 select-none ${cards.length > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
        onPointerDown={(e) => {
          if (e.button !== 0 || cards.length < 2) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          run.current?.stop();
          drag.current = { x: e.clientX, from: pos.get(), last: e.clientX, time: performance.now(), speed: 0, moved: false };
          setPointed(true);
        }}
        onPointerMove={(e) => {
          const now = drag.current;
          if (!now) return;
          if (Math.abs(e.clientX - now.x) > 6) now.moved = true;
          const time = performance.now();
          now.speed = (e.clientX - now.last) / Math.max(1, time - now.time);
          now.last = e.clientX;
          now.time = time;
          if (now.moved) pos.set(now.from - (e.clientX - now.x) / step());
        }}
        onPointerUp={(e) => {
          release(e);
          if (e.pointerType !== "mouse") setPointed(false);
        }}
        onPointerCancel={(e) => {
          release(e);
          setPointed(false);
        }}
      >
        <ul ref={list} className="mx-auto grid w-[min(74vw,19rem)] md:w-[min(58vw,30.5rem)]">
          {stage.map((card, i) => <Slide key={`${card.id}-${i}`} card={card} index={i} count={stage.length} copy={i >= cards.length} pos={pos} />)}
        </ul>
      </div>

      {cards.length > 1 && (
        <div className="relative -mt-4 flex items-center justify-center gap-4 sm:gap-6">
          <button type="button" onClick={() => move(-1)} aria-label="Previous review" className="grid size-12 cursor-pointer place-items-center rounded-full bg-ink text-lg text-paper hover:bg-red hover:text-white"><Arrow className="rotate-180" /></button>
          <span aria-hidden className="flex items-center gap-2">
            {cards.map((card, i) => <span key={card.id} className={`h-1.5 rounded-full transition-[width,background-color] duration-500 ease-out ${i === front ? "w-8 bg-red" : "w-1.5 bg-ink/20"}`} />)}
          </span>
          <button type="button" onClick={() => move(1)} aria-label="Next review" className="grid size-12 cursor-pointer place-items-center rounded-full bg-ink text-lg text-paper hover:bg-red hover:text-white"><Arrow /></button>
        </div>
      )}
    </div>
  );
}
