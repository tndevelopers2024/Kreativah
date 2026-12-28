"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

const menu = [{ href: "/", label: "Home" }, ...nav];

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  // Also goes to the top when you are already on the home page.
  const goHome = () => { close(); window.scrollTo(0, 0); };
  const isHome = usePathname() === "/";
  const [away, setAway] = useState(false);
  const [atTop, setAtTop] = useState(true);
  // At the top of the home page the bar lies over the banner photo, in white.
  const clear = isHome && atTop && !open;

  // On the home page the bar slides off while reading down and comes back on the way up.
  useEffect(() => {
    if (!isHome) return;
    let last = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      setAtTop(y < 8);
      if (Math.abs(y - last) < 2) return;
      setAway(y > last && y > window.innerHeight * 0.6);
      last = y;
    }
    // A reload can start part of the way down.
    const first = requestAnimationFrame(() => setAtTop(window.scrollY < 8));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  return (
    <header
      data-clear={clear || undefined}
      className={`group fixed inset-x-0 top-0 z-40 transition-[translate,background-color] duration-500 ${clear ? "bg-transparent" : "bg-paper/90 backdrop-blur"} ease-settle has-focus-visible:translate-y-0 motion-reduce:transition-none ${isHome && away && !open ? "-translate-y-[102%]" : ""}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      {/* Links sit beside the logo, the actions at the far end. */}
      <div className="flex h-[68px] home:h-14 items-center gap-3 px-5 sm:gap-6 lg:px-7">
        <Link href="/" aria-label="Kreativah home" onClick={goHome} className="shrink-0">
          <Image src={clear ? "/brand/logo-light.svg" : "/brand/logo.svg"} alt="" width={86} height={55} loading="eager" className="home:h-auto home:w-[4.5rem]" />
        </Link>
        <nav aria-label="Main" className="ml-10 hidden items-center gap-[30px] lg:flex">
          {menu.filter((item) => item.href !== "/blog").map((item) => (
            <Link key={item.href} href={item.href} onClick={item.href === "/" ? goHome : undefined} className="text-[13.5px] font-normal text-ash hover:text-black group-data-clear:text-white/85 group-data-clear:hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:gap-[22px]">
          <Link href="/blog" className="hidden text-[13.5px] font-normal text-ash hover:text-black lg:inline group-data-clear:text-white/85 group-data-clear:hover:text-white">
            Blog
          </Link>
          <Link href="/#quote" onClick={close} className="inline-flex h-[34px] px-4 text-[13.5px] leading-none font-medium items-center whitespace-nowrap rounded-full bg-black text-white home:text-paper shadow-[inset_0_1px_0_#ffffff1f,0_6px_18px_-8px_#00000073] hover:bg-red group-data-clear:bg-white group-data-clear:text-black group-data-clear:hover:bg-red group-data-clear:hover:text-white">
            Get a quote
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-full bg-mist lg:hidden group-data-clear:bg-white/15"
          >
            {/* Two bars that cross into a close mark. */}
            <span aria-hidden className="relative block h-2.5 w-4">
              <span className={`absolute inset-x-0 h-0.5 rounded-full bg-black group-data-clear:bg-white transition-all ${open ? "top-1 rotate-45" : "top-0"}`} />
              <span className={`absolute inset-x-0 h-0.5 rounded-full bg-black group-data-clear:bg-white transition-all ${open ? "top-1 -rotate-45" : "top-2"}`} />
            </span>
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        data-lenis-prevent
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-[68px] h-[calc(100dvh-68px)] home:top-14 home:h-[calc(100dvh-3.5rem)] overflow-y-auto bg-paper lg:hidden"
      >
        <ul className="wrap flex flex-col gap-1 py-8">
          {[...menu, { href: "/#quote", label: "Get a quote" }].map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={item.href === "/" ? goHome : close} className="block py-2 font-heading text-4xl">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
