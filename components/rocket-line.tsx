"use client";

import { motion, useInView, useMotionValueEvent, useScroll } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { seen, useSoft, useStill } from "./motion";

type Point = { x: number; y: number };

/** Along the first row of stops, round the edge, back along the next. */
function across(points: Point[], width: number) {
  const rows: Point[][] = [];
  for (const p of points) {
    const row = rows.at(-1);
    // Within a row x always grows, so a smaller x starts a new row.
    if (row && p.x > row.at(-1)!.x) row.push(p);
    else rows.push([p]);
  }
  let d = "";
  let last: Point | undefined;
  rows.forEach((row, r) => {
    (r % 2 ? [...row].reverse() : row).forEach((p, i) => {
      if (!last) d = `M${p.x} ${p.y}`;
      else if (i === 0) {
        // The turn into the next row, kept just inside the edge.
        const edge = r % 2 ? last.x + (width - last.x) * 1.32 : last.x - last.x * 1.32;
        d += `C${edge} ${last.y} ${edge} ${p.y} ${p.x} ${p.y}`;
      } else {
        const half = (last.x + p.x) / 2;
        d += `C${half} ${last.y} ${half} ${p.y} ${p.x} ${p.y}`;
      }
      last = p;
    });
  });
  return d;
}

/** Down from stop to stop. Where they stand left and right in turn, the line winds from side to side between them. */
function down(points: Point[]) {
  return points.reduce((d, p, i) => {
    if (i === 0) return `M${p.x} ${p.y}`;
    const last = points[i - 1];
    const half = (last.y + p.y) / 2;
    return `${d}C${last.x} ${half} ${p.x} ${half} ${p.x} ${p.y}`;
  }, "");
}

/** One row that lifts off after the last stop. Stops that stand under each other get a straight line down. */
function launch(points: Point[], width: number) {
  if (points.every((p) => Math.abs(p.x - points[0].x) < 2)) return down(points);
  const last = points[points.length - 1];
  const end = Math.min(last.x + 150, width - 40);
  return `${across(points, width)}C${last.x + 70} ${last.y} ${end - 24} ${last.y - 14} ${end} ${last.y - 78}`;
}

const routes = { across, down, launch };

/** Where the line's start and its end are on the screen when the flight begins and when it is over. */
const flights = {
  across: ["start 95%", "end 55%"],
  // Going down the page with the reader, at about the same height on the screen all the way.
  down: ["start 62%", "end 62%"],
  launch: ["start 90%", "end 45%"],
} as const;

/** The middle of a stop, measured from the corner of the box. Offsets, unlike screen positions, do not change while something is gliding in. */
function middle(stop: HTMLElement, box: HTMLElement): Point {
  let x = stop.offsetWidth / 2;
  let y = stop.offsetHeight / 2;
  for (let at: HTMLElement | null = stop; at && at !== box; at = at.offsetParent as HTMLElement | null) {
    x += at.offsetLeft;
    y += at.offsetTop;
  }
  return { x, y };
}

/** A rocket pointing right, with its tail at 0,0, where the line ends. */
export function Rocket() {
  return (
    <g className="fill-paper stroke-red" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21-10.5C16-17 10-18.5 3-17.5L9.5-8.5M21 10.5C16 17 10 18.5 3 17.5L9.5 8.5" />
      <path d="M9.5-8.5C20-13.5 35-11.5 46 0 35 11.5 20 13.5 9.5 8.5 6.5 3 6.5-3 9.5-8.5Z" />
      <path d="M35-8C31.5-3 31.5 3 35 8" fill="none" />
      <circle cx="22" cy="0" r="4" />
      <path d="M1-6H-7M1 6H-7" />
    </g>
  );
}

/**
 * A line behind its content, through the middle of everything marked `data-stop`. It is drawn in red as the page is
 * scrolled, with a rocket flying at its end. Without motion the whole line is red and there is no rocket.
 */
export function RocketLine({ route, className = "", children }: { route: keyof typeof routes; className?: string; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const rocket = useRef<SVGGElement>(null);
  /** The room behind the first stop. The rocket waits there, so it is never longer than this. */
  const room = useRef(Infinity);
  const [path, setPath] = useState("");
  const still = useStill();
  // On the inner pages the line waits for the first stop, or the rocket would stand there alone.
  const shown = useInView(box, seen) || route === "across";
  // The scrolling alone moves the rocket: a place on the page is a place on the line, evenly from end to end.
  const { scrollYProgress } = useScroll({ target: box, offset: [...flights[route]] });
  const drawn = useSoft(scrollYProgress);

  /** Puts the rocket at the end of the red line, turned the way the line is going. */
  const fly = useCallback((p: number) => {
    const el = line.current;
    const total = el?.getTotalLength();
    if (!el || !total || !rocket.current) return;
    const at = Math.max(0, Math.min(1, p)) * total;
    const tail = el.getPointAtLength(at);
    const back = el.getPointAtLength(at - 2);
    const ahead = el.getPointAtLength(at + 2);
    const angle = (Math.atan2(ahead.y - back.y, ahead.x - back.x) * 180) / Math.PI;
    const scale = Math.min(window.innerWidth < 1024 ? 0.65 : 1, room.current / 46);
    rocket.current.setAttribute("transform", `translate(${tail.x} ${tail.y}) rotate(${angle}) scale(${scale})`);
  }, []);
  useMotionValueEvent(drawn, "change", fly);
  // A new width gives a new line, so the rocket has to be put back on it.
  useEffect(() => fly(drawn.get()), [path, still, drawn, fly]);

  // The line goes through wherever the stops really are, so it fits any screen width.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const watch = new ResizeObserver(() => {
      const stops = Array.from(el.querySelectorAll<HTMLElement>("[data-stop]"));
      if (stops.length === 0) return;
      room.current = stops[0].offsetWidth / 2 - 3;
      const points = stops.map((stop) => middle(stop, el));
      const d = routes[route](points, el.offsetWidth);
      line.current?.setAttribute("d", d);
      setPath(d);
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, [route]);

  return (
    <div ref={box} className={`relative isolate ${className}`}>
      <svg aria-hidden fill="none" className={`pointer-events-none absolute inset-0 -z-10 size-full overflow-visible transition-opacity duration-700 ${shown ? "" : "opacity-0"}`}>
        <path ref={line} d={path} className="stroke-ink/15" strokeWidth="1.5" />
        {path && <motion.path d={path} className="stroke-red" strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: still ? 1 : drawn }} />}
        {path && !still && <g ref={rocket}><Rocket /></g>}
      </svg>
      {children}
    </div>
  );
}
