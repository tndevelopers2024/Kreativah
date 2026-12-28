"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import close from "@/images/photoshoot-close.jpg";
import shoot from "@/images/photoshoot.jpg";
import { Icon } from "./icons";
import { Lead } from "./lead";
import { Rise } from "./motion";

/** A stand-in for words: the frames show where a picture goes, without inventing anyone's text. */
const Bar = ({ className }: { className: string }) => <span aria-hidden className={`block rounded-full ${className}`} />;

/** One of the four places. The name sits in the top corner, the object stands at the foot. */
function Place({ name, className, children }: { name: string; className: string; children: React.ReactNode }) {
  return (
    <Rise as="figure" className={`relative flex flex-col overflow-hidden rounded-3xl ${className}`}>
      <figcaption className="absolute top-5 left-5 z-10 font-heading text-[1.0625rem] sm:top-6 sm:left-6">{name}</figcaption>
      {children}
    </Rise>
  );
}

/** A roadside hoarding. Its lamps come on as it scrolls into view. */
function Hoarding() {
  const still = useReducedMotion();
  return (
    <div className="mx-auto flex w-full max-w-[52rem] flex-col items-center px-4 pt-16 sm:px-8">
      {/* Lamps */}
      <div aria-hidden className="flex w-full justify-around">
        {[0, 1, 2].map((n) => (
          <span key={n} className="flex flex-col items-center">
            <span className="h-2 w-7 rounded-t-full bg-[#4a4c4a]" />
            <span className="h-1 w-5 rounded-b-full bg-[#ffe9b0] shadow-[0_6px_22px_6px_#ffd8704d]" />
            <span className="h-3 w-0.5 bg-[#4a4c4a]" />
          </span>
        ))}
      </div>
      <div className="relative w-full rounded-md border-[6px] border-[#2c2e2c] shadow-[0_30px_60px_-20px_#000]">
        <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[5/2]">
          <Image src={close} alt="A close view of a camera screen showing a dish, set on a hoarding" fill placeholder="blur" sizes="(min-width: 896px) 830px, 92vw" className="object-cover object-[center_45%]" />
          <motion.span
            data-night
            aria-hidden
            className="absolute inset-0 bg-black"
            initial={{ opacity: 0.82 }}
            whileInView={{ opacity: still ? 0 : [0.82, 0.25, 0.65, 0] }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 1.3, times: still ? undefined : [0, 0.3, 0.45, 1], delay: 0.3 }}
          />
        </div>
      </div>
      {/* Posts down to the ground */}
      <div aria-hidden className="flex w-1/2 justify-between">
        <span className="h-14 w-3 bg-[#2c2e2c]" />
        <span className="h-14 w-3 bg-[#2c2e2c]" />
      </div>
      <span aria-hidden className="h-px w-full bg-white/15" />
      <span aria-hidden className="h-8" />
    </div>
  );
}

/** The wide crop as the top of a web page, on a laptop. */
function Laptop() {
  return (
    <div className="mx-auto mt-auto w-full max-w-[40rem] px-6 pt-16 pb-8 sm:px-10">
      <div className="overflow-hidden rounded-t-xl border-[7px] border-black bg-black">
        <div aria-hidden className="flex items-center gap-1.5 bg-white px-3 py-2">
          {["bg-red", "bg-black/20", "bg-black/20"].map((c, i) => (
            <span key={i} className={`size-2 rounded-full ${c}`} />
          ))}
          <Bar className="ml-3 h-2 w-2/5 bg-black/10" />
        </div>
        <div className="relative aspect-[16/9]">
          <Image src={shoot} alt="A photographer’s hands on a camera while shooting a pizza, as a website banner" fill placeholder="blur" sizes="(min-width: 1024px) 540px, 90vw" className="object-cover object-[center_60%]" />
          <span aria-hidden className="absolute inset-0 bg-linear-to-r from-black/80 via-black/35 to-transparent" />
          <span aria-hidden className="absolute inset-y-0 left-[7%] flex w-2/5 flex-col justify-center gap-2">
            <Bar className="h-3 w-full bg-white" />
            <Bar className="h-3 w-3/4 bg-white" />
            <Bar className="mt-1 h-1.5 w-5/6 bg-white/55" />
            <Bar className="mt-2 h-5 w-16 bg-red" />
          </span>
        </div>
      </div>
      {/* The base, a little wider than the screen */}
      <div aria-hidden className="relative -mx-6 h-3 rounded-b-2xl bg-[#c6c3bc]">
        <span className="absolute top-0 left-1/2 h-1.5 w-20 -translate-x-1/2 rounded-b-lg bg-[#a9a69f]" />
      </div>
    </div>
  );
}

/** The square crop as a post in a feed. */
function Post() {
  return (
    <div className="mx-auto mt-auto w-full max-w-[17rem] px-5 pt-20 pb-8">
      <div className="-rotate-3 overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-18px_#00000080]">
        <div aria-hidden className="flex items-center gap-2.5 p-3">
          <span className="size-8 rounded-full border-2 border-red bg-mist" />
          <span className="flex flex-col gap-1.5">
            <Bar className="h-2 w-20 bg-black/70" />
            <Bar className="h-1.5 w-12 bg-black/15" />
          </span>
        </div>
        <div className="relative aspect-square">
          <Image src={shoot} alt="The same photo shoot as a square social media post" fill placeholder="blur" sizes="(min-width: 640px) 480px, 90vw" className="object-cover object-[45%_center]" />
        </div>
        <div aria-hidden className="p-3">
          <div className="flex gap-3 text-black">
            <Icon name="heart" className="size-5 fill-red text-red" />
            <Icon name="chat" className="size-5" />
            <Icon name="send" className="size-5" />
          </div>
          <Bar className="mt-3 h-1.5 w-4/5 bg-black/15" />
        </div>
      </div>
    </div>
  );
}

/** The tall crop playing as a reel, on a phone. */
function Phone() {
  return (
    <div className="mx-auto mt-auto pt-16 pb-6">
      <div className="relative aspect-[9/18] w-[12.5rem] overflow-hidden rounded-[2.25rem] border-[7px] border-black bg-black text-white shadow-[0_24px_50px_-18px_#00000080]">
        <Image src={shoot} alt="The same photo shoot as a tall reel on a phone" fill placeholder="blur" sizes="(min-width: 640px) 700px, 190vw" className="object-cover object-[53%_center]" />
        <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-black/40" />
        <span aria-hidden className="absolute top-2 left-1/2 h-4 w-14 -translate-x-1/2 rounded-full bg-black" />
        {/* How far the reel has played */}
        <span aria-hidden className="absolute inset-x-3 top-8 h-0.5 overflow-hidden rounded-full bg-white/30">
          <motion.span className="block size-full origin-left bg-white" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 9, ease: "linear", repeat: Infinity }} />
        </span>
        <span aria-hidden className="absolute right-3 bottom-14 flex flex-col gap-4">
          <Icon name="heart" className="size-5" />
          <Icon name="chat" className="size-5" />
          <Icon name="send" className="size-5" />
        </span>
        <span aria-hidden className="absolute bottom-4 left-3 flex w-3/5 flex-col gap-1.5">
          <span className="flex items-center gap-2">
            <span className="size-5 rounded-full bg-red" />
            <Bar className="h-1.5 w-16 bg-white" />
          </span>
          <Bar className="h-1.5 w-full bg-white/60" />
        </span>
      </div>
    </div>
  );
}

/** The same shoot shown in the four places it ends up. */
export function OneShoot() {
  return (
    <section className="bg-mist" aria-labelledby="shoot">
      <div className="wrap section-y">
        <Rise><h2 id="shoot" className="t-section">
          <span className="block">One shoot, four</span> <span className="block">places to use <span className="text-red">it</span></span>
        </h2></Rise>
        <Lead>Tell us where the pictures will go before we shoot. We frame every size on the same day, so they match.</Lead>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12">
          <Place name="On a hoarding" className="bg-black text-white sm:col-span-2 lg:col-span-12">
            <Hoarding />
          </Place>
          <Place name="On your website" className="bg-white ring-1 ring-black/10 ring-inset sm:col-span-2 lg:col-span-6">
            <Laptop />
          </Place>
          <Place name="In a post" className="bg-red text-white lg:col-span-3">
            <Post />
          </Place>
          <Place name="As a reel" className="bg-paper lg:col-span-3">
            <Phone />
          </Place>
        </div>
      </div>
    </section>
  );
}
