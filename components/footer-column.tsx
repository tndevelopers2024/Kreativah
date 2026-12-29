"use client";

import { useState } from "react";

/** One column of footer links. On phones it is a row that opens when tapped; on wide screens it is always open. */
export function Column({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-labelledby={id} className="max-lg:border-b max-lg:border-ink/10">
      <h2 id={id} className="text-lg home:t-label home:font-semibold lg:text-[1.625rem]">
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-13 w-full items-center justify-between home:uppercase lg:hidden">
          {title}
          <span aria-hidden className="text-2xl text-red">{open ? "−" : "+"}</span>
        </button>
        <span className="max-lg:hidden">{title}</span>
      </h2>
      <div className={open ? "max-lg:pb-4" : "max-lg:hidden"}>{children}</div>
    </nav>
  );
}
