"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

const never = () => () => {};

/**
 * "404" with a magnifying glass for the nought. The glass sweeps in, settles, and shows
 * the address that was looked for.
 */
export function LostLens() {
  const path = usePathname();
  // The page is built ahead of time, so the address is only known in the browser.
  const ready = useSyncExternalStore(never, () => true, () => false);
  const first = `/${path.split("/")[1] ?? ""}`;
  const shown = first.length > 12 ? `${first.slice(0, 11)}…` : first;

  return (
    <div role="img" aria-label="404" className="flex items-center justify-center font-heading text-[min(38vw,42svh,26rem)] leading-none select-none">
      <span aria-hidden>4</span>
      <motion.span
        data-motion
        // Always light: it lies on red in both looks.
        data-theme="light"
        aria-hidden
        className="relative z-10 mx-[0.04em] block size-[0.74em] shrink-0"
        initial={{ x: "-85%", y: "12%", rotate: -22 }}
        animate={{ x: "0%", y: "0%", rotate: 0 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      >
        {/* The handle goes under the rim. */}
        <span className="absolute top-[80%] left-[80%] h-[0.13em] w-[0.28em] origin-left -translate-y-1/2 rotate-45 rounded-r-full bg-black" />
        <span className="absolute inset-0 rounded-full border-[0.09em] border-black bg-paper" />
        <span className="absolute inset-0 grid place-items-center text-red">
          <span style={{ fontSize: `${Math.min(0.12, 0.8 / Math.max(shown.length, 1))}em` }}>{ready ? shown : ""}</span>
        </span>
      </motion.span>
      <span aria-hidden>4</span>
    </div>
  );
}
