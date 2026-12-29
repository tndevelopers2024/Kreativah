"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import ads from "@/images/about.jpg";
import social from "@/images/get-found.jpg";
import video from "@/images/look-the-part.jpg";
import opening from "@/images/opening.jpg";
import branding from "@/images/planning.jpg";
import { Arrow, Icon, type IconName } from "./icons";
import { Lead } from "./lead";
import { Logo } from "./logo";
import { Deal, Rise, useStill } from "./motion";

const ease = [0.16, 1, 0.3, 1] as const;

/** Counts up while on screen, to drive the little pictures. Holds at `rest` for people who ask for less motion. */
function useTick(ms: number, rest: number) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  const still = useStill();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen || still) return;
    const timer = setInterval(() => setN((v) => v + 1), ms);
    return () => clearInterval(timer);
  }, [seen, still, ms]);
  return [ref, still ? rest : n] as const;
}

const shown: { name: string; icon: IconName; photo: StaticImageData }[] = [
  { name: "Branding", icon: "target", photo: branding },
  { name: "Social media", icon: "heart", photo: social },
  { name: "Paid ads", icon: "megaphone", photo: ads },
  { name: "Video & photo", icon: "camera", photo: video },
];

/** Our own site on a phone, scrolling slowly under its menu. Placed absolutely, so the long page never stretches the card. */
function PhonePicture() {
  const page = (
    <div className="flex flex-col items-center text-center">
      <p className="px-3 pt-6 font-heading text-[1.375rem] leading-[1.1] tracking-[-0.03em]">
        Digital marketing that brings you <span className="text-red">enquiries.</span>
      </p>
      <p className="mt-3 px-5 text-[0.625rem] leading-[1.7] font-medium text-ash">We get your business found on Google, followed on social media and messaged on WhatsApp.</p>
      <span className="mt-4 inline-flex h-8 items-center gap-2.5 rounded-full bg-ink pr-1 pl-3.5 text-[0.6875rem] font-medium text-paper">
        Get a quote
        <span className="grid size-6 place-items-center rounded-full bg-paper text-xs text-ink"><Arrow /></span>
      </span>
      <div className="relative mt-5 h-36 w-full"><Image src={opening} alt="" fill sizes="224px" className="object-cover" /></div>
      <p className="mt-7 font-heading text-[1.125rem] leading-[1.15] tracking-[-0.02em]"><span className="block whitespace-nowrap">Eight services,</span> <span className="block">one <span className="text-red">team</span></span></p>
      <div className="mt-4 grid w-full grid-cols-2 gap-x-2 gap-y-4 px-3 pb-7">
        {shown.map((s) => (
          <div key={s.name} className="flex flex-col items-center">
            <div className="relative size-[4.5rem]">
              <Image src={s.photo} alt="" fill sizes="72px" className="rounded-full object-cover" />
              <span className="absolute -right-0.5 bottom-0 grid size-6 place-items-center rounded-full border-2 border-paper bg-red text-white"><Icon name={s.icon} className="size-3" /></span>
            </div>
            <p className="mt-2 font-heading text-[0.75rem]">{s.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div aria-hidden className="relative h-[24rem] max-sm:h-[21rem] md:h-full md:min-h-[24rem]">
      <div className="absolute inset-y-0 left-1/2 flex w-[14.5rem] -translate-x-1/2 flex-col overflow-hidden rounded-t-[2.5rem] border-[7px] border-b-0 border-black bg-paper text-ink dark:border-[#3a3b3a] shadow-[0_24px_48px_-20px_rgb(0_0_0/0.35)]">
        {/* The camera and the menu stay put, so the page never runs into them. */}
        <div className="relative z-10 shrink-0 rounded-t-[2.0625rem] border-b border-ink/8 bg-paper px-3.5 pt-8 pb-2">
          <span className="absolute top-2 left-1/2 h-4.5 w-16 -translate-x-1/2 rounded-full bg-black dark:bg-[#3a3b3a]" />
          <div className="flex items-center justify-between">
            <Logo className="h-auto w-10" />
            <span className="flex size-7 flex-col items-center justify-center gap-[3px] rounded-full bg-mist"><span className="h-px w-3 bg-ink" /><span className="h-px w-3 bg-ink" /></span>
          </div>
        </div>
        {/* Two copies, so the loop has no seam. */}
        <motion.div animate={{ y: ["0%", "-50%"] }} transition={{ duration: 28, ease: "linear", repeat: Infinity }}>
          {page}
          {page}
        </motion.div>
      </div>
    </div>
  );
}

const enquiries: [IconName, string][] = [["phone", "New call"], ["chat", "New message"], ["briefcase", "New order"]];

/** Calls, messages and orders arriving one on top of another. */
function EnquiryPicture() {
  const [ref, n] = useTick(1700, 2);
  return (
    <div ref={ref} aria-hidden className="flex h-36 flex-col justify-end gap-2 overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout">
        {[n - 2, n - 1, n].filter((i) => i >= 0).map((i) => {
          const [icon, label] = enquiries[i % enquiries.length];
          return (
            <motion.p key={i} layout initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: i === n ? 1 : 0.55, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.6, ease }} className="flex items-center gap-3 rounded-2xl bg-mist p-2.5 text-[0.875rem] text-ink">
              <span className="grid size-8 place-items-center rounded-full bg-red text-white"><Icon name={icon} className="size-4" /></span>
              {label}
              <span className="mr-2 ml-auto size-2 rounded-full bg-[#22c55e]" />
            </motion.p>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

const steps: IconName[] = ["search", "window", "heart", "megaphone"];

/** One service switched on, then the next, then the next. */
function StepPicture() {
  const [ref, n] = useTick(1500, 0);
  const on = n % steps.length;
  return (
    <div ref={ref} aria-hidden className="flex h-36 max-sm:h-20 items-center">
      {steps.map((icon, i) => (
        <span key={icon} className={`flex items-center ${i ? "flex-1" : ""}`}>
          {i > 0 && (
            <span className="h-0.5 flex-1 bg-ink/10">
              <span className={`block h-full origin-left bg-red transition-transform duration-500 ${i <= on ? "scale-x-100" : "scale-x-0"}`} />
            </span>
          )}
          <span className={`grid size-12 place-items-center rounded-full border-2 transition duration-500 ${i <= on ? "border-red bg-red text-white" : "border-ink/10 bg-paper text-ink/30"} ${i === on ? "scale-115" : ""}`}>
            <Icon name={icon} className="size-5" />
          </span>
        </span>
      ))}
    </div>
  );
}

const words = [["Funnel optimisation", "More people call you"], ["Omnichannel presence", "Found everywhere"], ["Engagement metrics", "Who replied"]];

/** Jargon gets struck out and said again in plain words. */
function WordsPicture() {
  const [ref, n] = useTick(2800, 0);
  const [jargon, plain] = words[n % words.length];
  return (
    <div ref={ref} aria-hidden className="flex h-36 flex-col items-start justify-center gap-4 max-sm:h-24">
      <motion.p key={jargon} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative text-[0.9375rem] text-ash">
        {jargon}
        <motion.span className="absolute inset-x-[-4px] top-1/2 h-0.5 origin-left bg-red" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7, duration: 0.5, ease }} />
      </motion.p>
      <motion.p key={plain} initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ delay: 1.2, duration: 0.7, ease }} className="font-heading text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">
        {plain}
      </motion.p>
    </div>
  );
}

const question = "Who can help my shop?";

/** A question typed to an assistant, and an answer that quotes your page. */
function SearchPicture() {
  const [ref, n] = useTick(90, 60);
  const t = n % 75;
  const answered = t > question.length + 4;
  return (
    <div ref={ref} aria-hidden className="flex h-36 flex-col justify-center gap-3">
      <p className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-[0.875rem]">
        <Icon name="search" className="size-4 shrink-0 text-red" />
        {question.slice(0, t)}
        <span className="-ml-1.5 h-4 w-px animate-pulse bg-ink" />
      </p>
      <div className={`rounded-2xl bg-ink/5 p-4 transition duration-500 ${answered ? "opacity-100" : "translate-y-2 opacity-0"}`}>
        <span className="block h-2 w-11/12 rounded-full bg-ink/15" />
        <span className="mt-2 block h-2 w-3/5 rounded-full bg-ink/15" />
        <span className="mt-3 inline-block rounded-full bg-red px-3 py-1 text-[0.6875rem] leading-normal text-white">Source: your website</span>
      </div>
    </div>
  );
}

const reasons = [
  { t: "Built for the phone", d: "Every page, post and ad is designed for the phone first.", picture: <PhonePicture />, card: "lg:row-span-2 !pb-0" },
  { t: "Judged by enquiries", d: "We count calls, messages and orders. Likes are not the goal.", picture: <EnquiryPicture /> },
  { t: "Start with one thing", d: "Begin with one service. Add the next when it is earning its place.", picture: <StepPicture /> },
  { t: "Plain words", d: "Plans and reports you can read in a few minutes.", picture: <WordsPicture /> },
  { t: "Ready for AI search", d: "Clear pages that Google and AI assistants can quote.", picture: <SearchPicture /> },
];

/** Five reasons, each shown at work. */
export function WhyUs() {
  return (
    <section aria-labelledby="why">
      <div className="wrap section-y">
        <div className="text-center">
          <Rise><h2 id="why" className="t-section">
            Why choose <span className="text-red">Kreativah?</span>
          </h2></Rise>
          <Lead className="mx-auto">We plan around your business, not a ready-made package. Here is what that means once the work starts.</Lead>
        </div>

        <ul className="mt-12 grid gap-4 max-sm:mt-8 max-sm:gap-3 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Deal key={r.t} index={i} className={`glass flex flex-col overflow-hidden rounded-3xl p-6 lg:p-8 ${r.card ?? ""}`}>
              <h3 className="font-heading text-[1.5rem] leading-[1.2]">{r.t}</h3>
              <p className="mt-2 mb-6 max-w-[34ch] text-[0.875rem] leading-[1.7] text-ash">{r.d}</p>
              <div className={`mt-auto ${i === 0 ? "flex-1" : ""}`}>{r.picture}</div>
            </Deal>
          ))}
        </ul>
      </div>
    </section>
  );
}
