"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import team from "@/images/opening.jpg";
import { PillLink } from "./button";
import { Icon, type IconName } from "./icons";
import { Rise } from "./motion";

const words = ["customers.", "enquiries.", "orders."];
const places: IconName[] = ["search", "pin", "camera", "play", "chat"];

/** The word at the end of the headline changes every few seconds. It holds still for less motion. */
function Turning() {
  const still = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => clearInterval(timer);
  }, [still]);
  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden className="relative inline-grid overflow-hidden pb-[0.12em] align-bottom text-red">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={words[i]} initial={{ y: "110%" }} animate={{ y: 0 }} exit={{ y: "-110%" }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
            {words[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

/** The words on the left and a full photo beside them, which fades into the page under the words. On small screens the photo comes after them. */
export function Banner() {
  return (
    <section className="relative isolate flex min-h-[max(36rem,calc(100svh-10rem))] flex-col justify-center pt-28 lg:pb-10">
      <div className="relative order-last mt-10 h-80 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_22%,black_72%,transparent)] sm:h-[26rem] lg:absolute lg:inset-0 lg:-z-20 lg:mt-0 lg:h-auto lg:[mask-image:linear-gradient(to_bottom,black_82%,transparent)]">
        <Image src={team} alt="" fill loading="eager" sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-paper from-28% via-paper/85 via-46% to-transparent to-66% lg:block" />
        {/* Behind the menu. */}
        <div className="absolute inset-x-0 top-0 hidden h-36 bg-linear-to-b from-paper/95 via-paper/80 via-50% to-transparent lg:block" />
      </div>
      {/* A soft red light behind the words. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_30%_0%,var(--lamp),transparent)]" />
      <div className="wrap max-lg:text-center">
        <Rise>
          <h1 className="font-heading text-[clamp(2.5rem,5.6vw,5.25rem)] lg:text-[clamp(3rem,min(5.6vw,9.4svh),5.25rem)] leading-[1.05] tracking-[-0.035em]">
            <span className="block">Digital marketing</span> <span className="block">that brings you</span> <span className="block"><Turning /></span>
          </h1>
        </Rise>
        <Rise delay={0.1}>
          <p className="mt-6 max-w-[27rem] text-[15.5px] leading-[1.8] font-medium text-ash max-lg:mx-auto">
            We get your business found on Google, followed on social media and messaged on WhatsApp.
          </p>
        </Rise>
        <Rise delay={0.2} className="mt-8">
          <PillLink href="#quote">Get a quote</PillLink>
        </Rise>
        <Rise delay={0.3} className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 max-lg:justify-center">
          <span aria-hidden className="flex">
            {places.map((name) => (
              <span key={name} className="-ml-2.5 grid size-10 place-items-center rounded-full border border-ink/10 bg-card text-red first:ml-0">
                <Icon name={name} className="size-[1.125rem]" />
              </span>
            ))}
          </span>
          <span className="text-[13px] leading-snug text-ash">Search, maps, social, video and chat</span>
        </Rise>
      </div>
    </section>
  );
}
