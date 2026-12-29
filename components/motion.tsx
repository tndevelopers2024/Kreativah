"use client";

import { animate, motion, MotionConfig, useInView, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

/** Quick at first, then a long soft stop. Shared by everything that moves on the home page. */
const settle = [0.16, 1, 0.3, 1] as const;
/** The spring behind everything that glides: unhurried, and it settles without a bounce. */
export const glide = { type: "spring", stiffness: 150, damping: 26, mass: 0.9 } as const;
/** Something counts as reached once it is a little way up the screen. */
export const seen = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Holds a page. People who ask their device for less motion get fades without movement. */
export function HomeMotion({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div id="home" className={className}>{children}</div>
    </MotionConfig>
  );
}

/** Lifts its content into place the first time it is scrolled to. */
export function Rise({ as = "div", delay = 0, className, children }: {
  as?: "div" | "li" | "p" | "figure";
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      data-motion
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={seen}
      transition={{ ...glide, stiffness: 105, damping: 22, delay }}
    >
      {children}
    </Tag>
  );
}

/** How far each card leans while it is still in the pile, in degrees. */
const lean = [-7, 4, -3, 5, -4];

/**
 * A card that is dealt out: it starts leaning, part of the way to the middle of its row, and glides to its place.
 * The distance is measured, so on a phone, where cards stand one above another, it only comes up.
 */
export function Deal({ index, across = 3, className, children }: { index: number; across?: number; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, seen);
  const still = useStill();
  useEffect(() => {
    const el = ref.current;
    if (!inView || !el?.parentElement) return;
    if (still) {
      el.style.opacity = "1";
      return;
    }
    const own = el.getBoundingClientRect();
    const row = el.parentElement.getBoundingClientRect();
    const x = (row.left + row.width / 2 - own.left - own.width / 2) * 0.6;
    // A card as wide as its row leans less, or its corners would stick out past the screen.
    const tilt = lean[index % lean.length] * (own.width > row.width * 0.9 ? 0.35 : 1);
    const run = animate(
      el,
      { opacity: [0, 1], x: [x, 0], y: [50, 0], rotate: [tilt, 0] },
      { ...glide, stiffness: 95, damping: 21, delay: (index % across) * 0.05 },
    );
    return () => run.complete();
  }, [inView, still, index, across]);
  return <li ref={ref} data-motion style={{ opacity: 0 }} className={className}>{children}</li>;
}

/** A sentence that comes into focus one word after another. */
export function FocusWords({ text, className }: { text: string; className?: string }) {
  return (
    <motion.p className={className} initial="off" whileInView="on" viewport={seen} transition={{ staggerChildren: 0.04 }}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <motion.span
            data-motion
            className="inline-block"
            variants={{ off: { opacity: 0, y: "0.35em", filter: "blur(6px)" }, on: { opacity: 1, y: "0em", filter: "blur(0px)" } }}
            transition={{ duration: 0.8, ease: settle }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.p>
  );
}

/** One word of a heading that fills with ink as the page scrolls. */
export function InkWord({ progress, index, count, className, children }: {
  progress: MotionValue<number>;
  index: number;
  count: number;
  className?: string;
  children: React.ReactNode;
}) {
  const start = (0.55 * index) / Math.max(1, count - 1);
  const opacity = useTransform(progress, [start, start + 0.45], [0.13, 1]);
  return <motion.span data-motion style={{ opacity }} className={className}>{children}</motion.span>;
}

/** Scroll progress with the jerks taken out. */
export function useSoft(progress: MotionValue<number>) {
  return useSpring(progress, { stiffness: 160, damping: 34, mass: 0.5, restDelta: 0.0005 });
}

/** The crop that opens from a smaller rounded window to the full size. Sides are in percent, corners in pixels. */
export function useOpening(progress: MotionValue<number>, from: { y: number; x: number; round: number }, round: number) {
  const still = useStill();
  return useTransform(progress, (p) => {
    const left = still ? 0 : 1 - p;
    return `inset(${from.y * left}% ${from.x * left}% round ${round + (from.round - round) * left}px)`;
  });
}

/** A panel that opens up as it scrolls into view. */
export function OpenUp({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.2"] });
  const clipPath = useOpening(useSoft(scrollYProgress), { y: 12, x: 9, round: 40 }, 16);
  return <motion.div ref={ref} data-motion style={{ clipPath }} className={className}>{children}</motion.div>;
}

/** A photo that opens up on the way in and drifts slowly inside its frame. `focus` is the part to keep in view, as an object-* class. */
export function DriftPhoto({ src, alt, sizes, focus = "", className }: { src: StaticImageData; alt: string; sizes: string; focus?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useStill();
  const entering = useScroll({ target: ref, offset: ["start end", "start 0.45"] }).scrollYProgress;
  const passing = useScroll({ target: ref, offset: ["start end", "end start"] }).scrollYProgress;
  const clipPath = useOpening(useSoft(entering), { y: 6, x: 4.5, round: 32 }, 16);
  const y = useTransform(passing, (p) => (still ? "0%" : `${(p - 0.5) * 10}%`));
  return (
    <motion.div ref={ref} data-motion style={{ clipPath }} className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[7%]">
        <Image src={src} alt={alt} fill placeholder="blur" sizes={sizes} className={`object-cover ${focus}`} />
      </motion.div>
    </motion.div>
  );
}

/** Counts up from zero when it comes into view. Screen readers get the final number at once. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const still = useStill();
  useEffect(() => {
    const el = ref.current;
    if (!el || still) return;
    if (!inView) {
      el.textContent = "0";
      return;
    }
    const run = animate(0, value, { duration: 2, ease: settle, onUpdate: (v) => { el.textContent = String(Math.round(v)); } });
    return () => run.stop();
  }, [inView, still, value]);
  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden>{value}</span>
    </>
  );
}

/** A chart bar that grows from its foot. */
export function GrowBar({ delay = 0, className }: { delay?: number; className?: string }) {
  return (
    <motion.span
      data-motion
      className={`origin-bottom ${className ?? ""}`}
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={seen}
      transition={{ duration: 1.2, ease: settle, delay }}
    />
  );
}

/** Climbs into view from behind the line under it as the page reaches its end, fading where it meets the line. */
export function RiseFromLine({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useStill();
  const progress = useSoft(useScroll({ target: ref, offset: ["start end", "end end"] }).scrollYProgress);
  const y = useTransform(progress, (p) => (still ? "0%" : `${(1 - p) * 70}%`));
  return (
    <div ref={ref} className="overflow-hidden [mask-image:linear-gradient(to_bottom,black_45%,transparent_99%)]">
      <motion.div data-motion style={{ y }}>{children}</motion.div>
    </div>
  );
}

/** Whether a media query matches. False on the server and in the first drawing, so that both draw the same page. */
function useMedia(query: string) {
  const watch = useCallback((changed: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", changed);
    return () => media.removeEventListener("change", changed);
  }, [query]);
  return useSyncExternalStore(watch, () => window.matchMedia(query).matches, () => false);
}

/** True on the wide screens where sections may hold still while they scroll. Same condition as the pin: variant in globals.css. */
export function usePinned() {
  return useMedia("(min-width: 64rem) and (min-height: 46rem) and (prefers-reduced-motion: no-preference)");
}

/** True for people who ask their device for less motion. */
export function useStill() {
  return useMedia("(prefers-reduced-motion: reduce)");
}
