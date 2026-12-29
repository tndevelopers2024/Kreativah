"use client";

import { useEffect } from "react";
import { themeKey, themes, type Theme } from "@/lib/theme";
import { Icon } from "./icons";

function show(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute("content", themes[theme]);
}

/** Fades the whole page over to the other look. Older browsers, and people who ask for less motion, get it at once. */
function fadeTo(theme: Theme) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) show(theme);
  else document.startViewTransition(() => show(theme));
}

/** A moon on the light page, a sun on the dark one. The choice is remembered in the visitor's own browser. */
export function ThemeSwitch({ className = "" }: { className?: string }) {
  // Until they choose, the page keeps following the device, also when that changes in the evening.
  useEffect(() => {
    const device = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      try {
        if (localStorage.getItem(themeKey)) return;
      } catch {}
      fadeTo(device.matches ? "dark" : "light");
    };
    device.addEventListener("change", follow);
    return () => device.removeEventListener("change", follow);
  }, []);

  function change() {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(themeKey, theme);
    } catch {}
    fadeTo(theme);
  }

  return (
    <button type="button" onClick={change} aria-label="Switch between light and dark" title="Light or dark" className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-full noscript:hidden ${className}`}>
      <Icon name="moon" className="size-5 dark:hidden" />
      <Icon name="sun" className="hidden size-5 dark:block" />
    </button>
  );
}
