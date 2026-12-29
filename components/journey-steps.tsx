"use client";

import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { InkWord, useOpening, usePinned, useSoft } from "./motion";

type Step = { title: string; text: string; services: string; screen: React.ReactNode };

const secondsEach = 5;

/**
 * Four steps beside one phone. On wide screens the section holds still and scrolling moves through the steps.
 * On phones the steps play by themselves until one is tapped.
 */
export function JourneySteps({ lines, last, intro, steps, photo }: { lines: string[][]; last: string; intro: string; steps: Step[]; photo: StaticImageData }) {
  const track = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const pinned = usePinned();
  const still = useReducedMotion();
  const inView = useInView(panel, { amount: 0.3 });
  const bar = useMotionValue(0);

  // Measured on the track, which never sticks, so a reload halfway down gives the same positions.
  const through = useScroll({ target: track, offset: ["start start", "end end"] }).scrollYProgress;
  const inking = useSoft(useScroll({ target: track, offset: ["start 0.7", "start 0.2"] }).scrollYProgress);
  const opening = useSoft(useScroll({ target: track, offset: ["start end", "start 0.25"] }).scrollYProgress);
  const passing = useScroll({ target: track, offset: ["start end", "end start"] }).scrollYProgress;
  const clipPath = useOpening(opening, { y: 7, x: 5, round: 32 }, 24);
  const drift = useTransform(passing, (p) => (still ? "0%" : `${(p - 0.5) * 10}%`));

  useMotionValueEvent(through, "change", (p) => {
    if (!pinned) return;
    const at = p * steps.length;
    const now = Math.min(steps.length - 1, Math.floor(at));
    bar.set(Math.min(1, at - now));
    setActive(now);
  });

  useEffect(() => {
    if (pinned) return;
    if (!playing || still) {
      bar.set(1);
      return;
    }
    if (!inView) return;
    const run = animate(bar, [0, 1], { duration: secondsEach, ease: "linear", onComplete: () => setActive((n) => (n + 1) % steps.length) });
    return () => run.stop();
  }, [active, bar, inView, pinned, playing, steps.length, still]);

  function choose(i: number) {
    const el = track.current;
    if (!pinned || !el) {
      setPlaying(false);
      setActive(i);
      return;
    }
    const top = el.getBoundingClientRect().top + window.scrollY;
    const room = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (room * (i + 0.15)) / steps.length, behavior: "smooth" });
  }

  const words = lines.flat().length + 1;
  // How many words come before each line.
  const before = lines.map((_, i) => lines.slice(0, i).flat().length);

  return (
    <div ref={track} className="pin:h-[340svh]">
      <div className="wrap grid items-center gap-x-16 gap-y-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] pin:sticky pin:top-0 pin:h-svh pin:py-7">
        <div>
          <h2 id="journey" className="t-section">
            {lines.map((line, l) => (
              <span key={l} className="block">
                {line.map((word, w) => (
                  <span key={w}>{w > 0 && " "}<InkWord progress={inking} index={before[l] + w} count={words}>{word}</InkWord></span>
                ))}
                {l === lines.length - 1 && <>{" "}<InkWord progress={inking} index={words - 1} count={words} className="text-red">{last}</InkWord></>}
              </span>
            ))}
          </h2>
          <p className="t-lead mt-5 max-w-[46ch]">{intro}</p>
          <ol className="mt-8 border-b border-ink/10">
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className="relative border-t border-ink/10">
                  <motion.span aria-hidden style={{ scaleX: on ? bar : 0 }} className="absolute inset-x-0 -top-px h-px origin-left bg-ink" />
                  <h3 className="t-item">
                    <button type="button" aria-expanded={on} onClick={() => choose(i)} className={`flex w-full items-baseline gap-3 py-4 text-left font-medium transition-colors duration-500 hover:text-ink ${on ? "text-ink" : "text-ash"}`}>
                      <span className={`t-number transition-colors duration-500 ${on ? "text-red" : ""}`}>{i + 1}.</span> {s.title}
                    </button>
                  </h3>
                  <div inert={!on} className={`grid transition-[grid-template-rows,opacity] duration-700 ease-settle motion-reduce:transition-none ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="t-text max-w-[44ch] max-sm:min-h-[3.7em]">{s.text}</p>
                      <p className="t-note mt-1 pb-5">{s.services}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <motion.div ref={panel} aria-hidden data-motion style={{ clipPath }} className="relative grid h-[36rem] place-items-center overflow-hidden bg-black select-none pin:h-full pin:max-h-[46rem]">
          <motion.div style={{ y: drift }} className="absolute inset-x-0 -inset-y-[7%]">
            <Image src={photo} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 95vw, 300vw" className="object-cover" />
          </motion.div>
          <div data-screen data-theme="light" className="relative h-[31rem] w-[17rem] overflow-hidden rounded-[2.25rem] border-[9px] border-black bg-white text-black shadow-2xl shadow-black/40">
            {steps.map((s, i) => (
              <div key={s.title} data-on={i === active || undefined} className="screen absolute inset-0">{s.screen}</div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
