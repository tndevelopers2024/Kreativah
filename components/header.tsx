"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Arrow, CallIcon } from "./icons";
import { Logo } from "./logo";
import { ThemeSwitch } from "./theme-switch";

const menu = [{ href: "/", label: "Home" }, ...nav];

/** Blurred glass with a hint of red, for the bar and its drop-downs. */
const glass = "bg-paper/93 dark:bg-card/92 bg-[radial-gradient(60%_220%_at_50%_0%,color-mix(in_srgb,var(--color-red)_7%,transparent),transparent)] backdrop-blur-xl";

/** Lifts a row of the phone menu into place when it opens. */
const rise = (open: boolean) => `transition-[opacity,translate] duration-500 ease-settle motion-reduce:transition-none ${open ? "" : "translate-y-4 opacity-0"}`;

/** The links that drop down under a menu item, by the item's address. */
export type MenuLinks = Record<string, { href: string; label: string }[]>;

/**
 * At the top of a page the bar is see-through, with a thin line under it, and scrolls away with the page.
 * Further down it is a bar of blurred glass, with the same soft red light as the opening, that slides away while reading down and comes back on the way up.
 * Back at the very top it turns see-through again, in the same place.
 */
export function Header({ links }: { links: MenuLinks }) {
  const [open, setOpen] = useState(false);
  // "waiting" is out of sight before it has ever been shown, so it does not slide away from the top of the page.
  const [bar, setBar] = useState<"top" | "waiting" | "shown" | "away">("top");
  const stuck = bar !== "top";
  const pathname = usePathname();
  /** The phone menu item whose links are showing, by its address. */
  const [branch, setBranch] = useState("");
  const close = () => { setOpen(false); setBranch(""); };
  // Also goes to the top when you are already on the home page.
  const goHome = () => { close(); window.scrollTo(0, 0); };

  useEffect(() => {
    let last = window.scrollY;
    const check = () => {
      const y = window.scrollY;
      const down = y > last;
      if (y >= 4 && Math.abs(y - last) < 2) return;
      last = y;
      setBar((was) => {
        if (y < 4) return "top";
        if (was === "top") return y > 320 ? (down ? "waiting" : "shown") : "top";
        if (!down) return "shown";
        return was === "shown" ? "away" : was;
      });
    };
    // A reload can start part of the way down.
    const first = requestAnimationFrame(() => window.scrollY > 320 && setBar("shown"));
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", check);
    };
  }, []);

  // The page behind the phone menu holds still, and a screen turned wide enough for the full bar closes it.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const wide = window.matchMedia("(min-width: 64rem)");
    const leave = () => { if (wide.matches) setOpen(false); };
    root.style.overflow = "hidden";
    wide.addEventListener("change", leave);
    return () => {
      root.style.overflow = "";
      wide.removeEventListener("change", leave);
    };
  }, [open]);

  const here = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const call = site.phone
    ? { href: `tel:${site.phone.replace(/[^+\d]/g, "")}`, small: "Call anytime", large: site.phone }
    : { href: "/contact", small: "Have a project?", large: "Talk to us" };

  return (
    <header
      className={`inset-x-0 top-0 ${open ? "z-50" : "z-40"} border-b ${stuck || open ? "fixed border-ink/10" : "absolute border-ink/10"} ${(bar === "waiting" || bar === "away") && !open ? "-translate-y-full has-focus-visible:translate-y-0" : stuck || open ? "shadow-[0_12px_32px_-20px_#00000047]" : ""} ${bar === "shown" || bar === "away" ? "transition-[translate,box-shadow] duration-500 ease-settle motion-reduce:transition-none" : ""}`}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        close();
        // Also shuts a drop-down that keyboard focus had opened.
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      }}
    >
      {/* On its own layer: a drop-down inside a blurred element could not blur the page behind it. */}
      {(stuck || open) && <div aria-hidden className={`absolute inset-0 -z-10 ${open ? "bg-paper" : glass}`} />}
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Link href="/" aria-label="Kreativah home" onClick={goHome} className="shrink-0">
          <Logo eager className="h-auto w-[4.5rem] lg:w-20" />
        </Link>

        <nav aria-label="Main" className="hidden self-stretch lg:block">
          <ul className="flex h-full gap-7 xl:gap-9">
            {menu.map((item) => {
              const sub = links[item.href];
              return (
                <li key={item.href} className="group relative flex">
                  <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={item.href === "/" ? goHome : undefined} className={`flex items-center text-[0.9375rem] font-medium hover:text-red ${here(item.href) ? "text-red" : "text-ink"}`}>
                    {item.label}
                  </Link>
                  {sub && (
                    <ul className={`invisible absolute top-full -left-5 w-72 translate-y-2 rounded-b-2xl ${glass} py-3 opacity-0 shadow-[0_24px_40px_-20px_#00000047] dark:border dark:border-t-0 dark:border-ink/10 transition-[opacity,translate,visibility] duration-300 ease-settle group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-has-focus-visible:visible group-has-focus-visible:translate-y-0 group-has-focus-visible:opacity-100 motion-reduce:transition-none`}>
                      {sub.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} className="block px-5 py-2 text-[0.875rem] font-medium hover:text-red">{link.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 lg:gap-5">
          <ThemeSwitch className="max-lg:bg-mist lg:border lg:border-ink/10 lg:hover:text-red" />
          <Link href={call.href} className="hidden items-center gap-3 text-ink hover:text-red lg:flex">
            <span aria-hidden className="grid size-11 place-items-center rounded-full bg-red text-white"><CallIcon className="size-[1.125rem]" /></span>
            <span className="block leading-tight">
              <span className="block text-[0.8125rem] font-medium text-ash">{call.small}</span>
              <span className="mt-0.5 block text-[0.9375rem] font-semibold whitespace-nowrap">{call.large}</span>
            </span>
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => (open ? close() : setOpen(true))}
            className="grid size-11 place-items-center rounded-full bg-mist lg:hidden"
          >
            {/* Two bars that cross into a close mark. */}
            <span aria-hidden className="relative block h-2.5 w-4">
              <span className={`absolute inset-x-0 h-0.5 rounded-full bg-ink transition-all ${open ? "top-1 rotate-45" : "top-0"}`} />
              <span className={`absolute inset-x-0 h-0.5 rounded-full bg-ink transition-all ${open ? "top-1 -rotate-45" : "top-2"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Fills the screen under the bar. The rows rise in one after another. */}
      <nav
        id="mobile-menu"
        data-lenis-prevent
        aria-label="Mobile"
        inert={!open}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-ink/8 bg-paper transition-[opacity,visibility] duration-300 motion-reduce:transition-none lg:hidden ${open ? "" : "invisible opacity-0"}`}
      >
        <div className="wrap flex min-h-full flex-col pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <ul>
            {menu.map((item, i) => {
              const sub = links[item.href];
              const shown = branch === item.href;
              return (
                <li key={item.href} className={`border-b border-ink/8 ${rise(open)}`} style={{ transitionDelay: open ? `${60 + i * 45}ms` : "0ms" }}>
                  <div className="flex items-center">
                    <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={item.href === "/" ? goHome : close} className={`flex flex-1 items-center gap-3 py-4 font-heading text-[1.625rem] leading-tight ${here(item.href) ? "text-red" : "text-ink"}`}>
                      {item.label}
                      {here(item.href) && <span aria-hidden className="size-1.5 rounded-full bg-red" />}
                    </Link>
                    {sub && (
                      <button type="button" aria-expanded={shown} aria-controls={`mobile${item.href.replace("/", "-")}`} aria-label={`${shown ? "Hide" : "Show"} all ${item.label.toLowerCase()}`} onClick={() => setBranch(shown ? "" : item.href)} className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300 ${shown ? "bg-red text-white" : "bg-mist text-ink"}`}>
                        <span aria-hidden className="relative block size-3.5">
                          <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-current" />
                          <span className={`absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-current transition-[rotate] duration-300 motion-reduce:transition-none ${shown ? "" : "rotate-90"}`} />
                        </span>
                      </button>
                    )}
                  </div>
                  {sub && (
                    <div id={`mobile${item.href.replace("/", "-")}`} inert={!shown} className={`grid transition-[grid-template-rows,opacity] duration-400 ease-settle motion-reduce:transition-none ${shown ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}>
                      <ul className="min-h-0 overflow-hidden">
                        {sub.map((link) => (
                          <li key={link.href} className="last:pb-4">
                            <Link href={link.href} onClick={close} className={`block border-l-2 py-3 pl-4 text-[0.9375rem] leading-snug font-medium ${pathname === link.href ? "border-red text-red" : "border-ink/10 text-ash"}`}>{link.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className={`mt-auto pt-8 ${rise(open)}`} style={{ transitionDelay: open ? "360ms" : "0ms" }}>
            <Link href={call.href} onClick={close} className="flex items-center gap-4 rounded-2xl bg-black p-4 text-white dark:bg-card">
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-red"><CallIcon className="size-5" /></span>
              <span className="flex-1 leading-tight">
                <span className="block text-[0.8125rem] font-medium text-white/70">{call.small}</span>
                <span className="mt-1 block font-heading text-xl">{call.large}</span>
              </span>
              <Arrow className="mr-2 text-xl" />
            </Link>
            {/* With no number yet, the block above already leads to the contact page. */}
            {site.phone && <Link href="/contact" onClick={close} className="link mt-2 block py-3 text-center text-[0.9375rem] font-medium">Get a quote</Link>}
          </div>
        </div>
      </nav>
    </header>
  );
}
