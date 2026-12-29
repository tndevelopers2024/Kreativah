"use client";

import { useState } from "react";
import { Icon } from "./icons";

/** Opens the device's own share sheet. Where there is none, it copies the address of the page. */
export function ShareButton({ title }: { title: string }) {
  const [said, setSaid] = useState("Share this post");

  async function share() {
    const url = location.origin + location.pathname;
    if (navigator.share) {
      // Closing the sheet without sharing counts as an error, and needs no message.
      await navigator.share({ title, url }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setSaid("Link copied");
    } catch {
      setSaid("Copy the link from the address bar");
    }
  }

  return (
    <button type="button" onClick={share} className="inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-ink/15 bg-paper px-5 text-[0.875rem] whitespace-nowrap">
      <Icon name="send" className="size-4 text-red" />
      <span aria-live="polite">{said}</span>
    </button>
  );
}
