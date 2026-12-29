"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import shoot from "@/images/hotels.jpg";
import { Lead } from "./lead";
import { glide, Rise } from "./motion";

/** Width over height of the photo itself. */
const whole = shoot.width / shoot.height;

/**
 * The four places a picture ends up and the shape each one needs (`r` is width over height).
 * `focus` is the part of the photo kept: 0 is the top or left edge, 1 the bottom or right.
 */
const places = [
  { name: "Hoarding", shape: "5 : 2", r: 5 / 2, focus: 0.62, box: "col-span-2 aspect-[5/2]" },
  { name: "Website", shape: "16 : 9", r: 16 / 9, focus: 0.9, box: "max-sm:col-span-2 aspect-video" },
  { name: "Post", shape: "1 : 1", r: 1, focus: 0.5, box: "aspect-square" },
  { name: "Reel", shape: "9 : 16", r: 9 / 16, focus: 0.55, box: "aspect-[9/16] sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:aspect-auto" },
];

/** Sizes the whole photo so that it just covers a box of shape `r`. The box cuts off the rest. */
function cover(r: number, focus: number) {
  return r > whole
    ? { width: "100%", aspectRatio: whole, top: `${-(r / whole - 1) * focus * 100}%`, left: 0 }
    : { height: "100%", aspectRatio: whole, left: `${-(whole / r - 1) * focus * 100}%`, top: 0 };
}

/**
 * One photo that becomes four. The boxes first show a single picture running across all of them,
 * then each one settles on its own crop. Without scripts or motion the four crops are simply there.
 */
export function OneShoot() {
  const grid = useRef<HTMLUListElement>(null);
  const seen = useInView(grid, { amount: 0.55, once: true });
  const still = useReducedMotion();
  const opened = useRef(false);

  useEffect(() => {
    const ul = grid.current;
    if (!ul || still || opened.current) return;
    const boxes = Array.from(ul.children) as HTMLElement[];

    /** 0 is the one large picture, 1 the four crops. */
    const show = (p: number) => {
      const width = Math.max(ul.offsetWidth, ul.offsetHeight * whole);
      const left = (ul.offsetWidth - width) / 2;
      const top = (ul.offsetHeight - width / whole) / 2;
      for (const box of boxes) {
        const photo = box.querySelector<HTMLElement>("[data-photo]")!;
        const x = left - box.offsetLeft - photo.offsetLeft;
        const y = top - box.offsetTop - photo.offsetTop;
        const scale = width / photo.offsetWidth;
        photo.style.transform = p === 1 ? "" : `translate(${x * (1 - p)}px, ${y * (1 - p)}px) scale(${1 + (scale - 1) * (1 - p)})`;
        box.querySelector<HTMLElement>("[data-name]")!.style.opacity = p === 1 ? "" : `${Math.max(0, p * 2 - 1)}`;
      }
    };

    if (!seen) {
      // Joined up and waiting, also when the window changes size.
      const watch = new ResizeObserver(() => show(0));
      watch.observe(ul);
      return () => watch.disconnect();
    }
    // A moment to take in the whole picture before it comes apart.
    const run = animate(0, 1, { ...glide, stiffness: 42, damping: 14, delay: 0.7, onUpdate: show, onComplete: () => { opened.current = true; show(1); } });
    return () => run.stop();
  }, [seen, still]);

  return (
    <section aria-labelledby="shoot">
      <div className="wrap section-y">
        <div className="text-center">
          <Rise><h2 id="shoot" className="t-section">
            One shoot, four places to use <span className="text-red">it</span>
          </h2></Rise>
          <Lead className="mx-auto">Tell us where the pictures will go before we shoot. We frame every size on the same day, so they match.</Lead>
        </div>

        <Rise className="mt-12">
          {/* The columns are set so that every box keeps its true shape and all the edges line up. */}
          <ul ref={grid} className="relative grid grid-cols-[16fr_9fr] gap-2.5 sm:grid-cols-[16fr_9fr_11fr] lg:gap-4">
            {places.map((p, i) => (
              <li key={p.name} className={`relative min-w-0 overflow-hidden rounded-2xl bg-ink/10 lg:rounded-3xl ${p.box}`}>
                <div data-photo className="absolute max-w-none origin-top-left" style={cover(p.r, p.focus)}>
                  <Image src={shoot} alt={i === 0 ? "A hotel courtyard with striped sofas, a small table and arched doorways" : ""} fill placeholder="blur" sizes="(min-width: 640px) 100vw, 170vw" className="object-cover" />
                </div>
                <p data-name className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-[0.8125rem] leading-normal font-semibold whitespace-nowrap lg:bottom-5 lg:left-5 lg:px-4 lg:py-2 lg:text-[0.875rem]">
                  {p.name} <span className="font-medium text-ash max-sm:hidden">{p.shape}</span>
                </p>
              </li>
            ))}
          </ul>
        </Rise>
      </div>
    </section>
  );
}
