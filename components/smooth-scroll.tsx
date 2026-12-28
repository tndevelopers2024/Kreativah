"use client";

import { ReactLenis } from "lenis/react";
import { useEffect } from "react";
import "lenis/dist/lenis.css";

/**
 * Eased scrolling for the whole page, including jumps from links.
 * Lenis turns the easing off by itself for people who ask their device to reduce motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    // Lenis glides to a link's target but leaves the browser's instant jump in place, so stop that jump here.
    function hold(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      if (url.hash !== location.hash) history.pushState(null, "", url.hash);
      // Move keyboard focus along too, as the browser's own jump would have.
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
    document.addEventListener("click", hold);
    return () => document.removeEventListener("click", hold);
  }, []);

  return <ReactLenis root options={{ anchors: true, allowNestedScroll: true, lerp: 0.1 }} />;
}
