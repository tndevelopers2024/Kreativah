"use client";

import { useEffect, useRef, useState } from "react";
import { QuoteForm } from "./quote-form";

/** One field and one button. The full form opens in the same panel, with what was typed already filled in. */
export function QuoteStart({ service }: { service?: string }) {
  const field = useRef<HTMLInputElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [contact, setContact] = useState<string | null>(null);

  useEffect(() => {
    if (contact === null) return;
    card.current?.querySelector("input")?.focus({ preventScroll: true });
    card.current?.scrollIntoView({ block: "start" });
  }, [contact]);

  function open(e?: React.FormEvent) {
    e?.preventDefault();
    setContact(field.current?.value.trim() ?? "");
  }

  if (contact !== null) {
    return (
      <div ref={card} className="mt-[30px] w-full max-w-[42rem] scroll-mt-24 rounded-2xl bg-card p-5 text-left text-ink sm:p-8">
        <QuoteForm contact={contact} service={service} />
      </div>
    );
  }

  return (
    <>
      <form onSubmit={open} className="mt-[30px] flex w-full max-w-[27.5rem] items-center gap-2 rounded-full bg-white/12 p-[5px] pl-[18px] backdrop-blur-[14px] focus-within:outline-2 focus-within:outline-white">
        <input ref={field} aria-label="Phone number or email" placeholder="Phone or email" className="h-[42px] min-w-0 flex-1 bg-transparent text-[14.5px] text-white outline-none placeholder:text-white/65 max-sm:text-base" />
        <button type="submit" className="h-[42px] shrink-0 rounded-full bg-white px-4 text-[13.5px] font-medium text-black transition-colors hover:bg-red hover:text-white">
          Get a quote
        </button>
      </form>
      <p className="mt-3 t-note text-white/80">
        Rather tell us everything? <button type="button" onClick={() => open()} className="inline-block py-1 max-sm:py-3 underline underline-offset-4 hover:text-white">Use the full form</button>
      </p>
    </>
  );
}
