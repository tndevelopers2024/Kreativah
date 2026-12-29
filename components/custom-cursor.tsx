"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

// Devices without a mouse keep their own behaviour. Watched, so plugging one into a tablet counts.
const MOUSE = "(hover: hover) and (pointer: fine)";

function watchMouse(change: () => void) {
  const media = window.matchMedia(MOUSE);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}

/** What the arrow reacts to. */
const TARGETS = 'a[href], button:not(:disabled), summary, label, [role="button"]';
/** Where the ordinary cursor is better, for typing and choosing. */
const FIELDS = "input, textarea, select, [contenteditable='true']";

/** A red arrow with a small dot trailing it. Over a link or button the arrow turns upright and grows. */
export function CustomCursor() {
  const mouse = useSyncExternalStore(watchMouse, () => window.matchMedia(MOUSE).matches, () => false);
  const still = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [over, setOver] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const glide = { stiffness: 260, damping: 26, mass: 0.6 };
  const trailX = useSpring(x, glide);
  const trailY = useSpring(y, glide);

  useEffect(() => {
    if (!mouse) return;
    const look = (at: Element | null) => {
      setOver(Boolean(at?.closest(TARGETS)));
      setVisible(at !== null && !at.closest(FIELDS));
    };
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (e.buttons === 0) setPressed(false);
      look(e.target as Element);
    };
    const scroll = () => look(document.elementFromPoint(x.get(), y.get()));
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const hide = () => setVisible(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    window.addEventListener("blur", hide);
    document.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("blur", hide);
      document.removeEventListener("mouseleave", hide);
    };
  }, [mouse, x, y]);

  // The ordinary cursor is hidden only while this one is on screen.
  useEffect(() => {
    document.documentElement.classList.toggle("custom-cursor-on", mouse && visible);
    return () => document.documentElement.classList.remove("custom-cursor-on");
  }, [mouse, visible]);

  if (!mouse || !visible) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[99999]">
      {/* With less motion asked for there is nothing trailing. */}
      {!still && (
        <motion.span className="absolute top-0 left-0" style={{ x: trailX, y: trailY }}>
          <span className={`absolute top-3 left-3 block size-2 rounded-full bg-red transition-[scale,opacity] duration-300 ${over ? "scale-0 opacity-0" : "opacity-60"}`} />
        </motion.span>
      )}
      <motion.div className="absolute top-0 left-0" style={{ x, y }}>
        {/* The tip of the arrow is at its top left corner, which is where the pointer is. It turns and grows about the tip. */}
        <svg viewBox="0 0 18 18" className={`size-[1.375rem] origin-top-left overflow-visible fill-red stroke-white transition-[rotate,scale] duration-300 ease-settle ${over ? "rotate-[12deg] scale-125" : ""} ${pressed ? "!scale-90" : ""}`}>
          <path d="M0 0 6.5 17 9.5 9.5 17 6.5Z" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </div>
  );
}
