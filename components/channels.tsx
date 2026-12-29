import Link from "next/link";
import { Icon, type IconName } from "./icons";

// Each name is set differently, so the row reads like a wall of logos.
const channels: [IconName, string, string][] = [
  ["search", "Google Search", "font-serif text-2xl tracking-[-0.01em]"],
  ["pin", "Google Maps", "font-mono text-sm font-semibold tracking-[0.16em] uppercase"],
  ["camera", "Instagram", "font-serif text-[1.6875rem] font-bold tracking-[-0.04em] italic"],
  ["thumb", "Facebook", "text-[1.5625rem] font-extrabold tracking-[-0.03em]"],
  ["play", "YouTube", "text-[1.1875rem] font-semibold tracking-[-0.03em]"],
  ["briefcase", "LinkedIn", "text-[0.78125rem] font-medium tracking-[0.28em] uppercase"],
  ["chat", "WhatsApp", "font-serif text-2xl tracking-[-0.01em] [font-variant:small-caps]"],
  ["mail", "Email", "font-mono text-sm font-semibold"],
];

/**
 * Where we market a business, as a row that keeps moving. It stops under the pointer.
 * No pages or accounts exist for these yet, so each one opens the 404 page.
 */
export function Channels() {
  return (
    <section className="py-12 md:py-16" aria-labelledby="channels">
      <h2 id="channels" className="px-5 text-center font-sans font-medium text-[0.8125rem] leading-normal tracking-normal text-dim">
        Getting your business found wherever customers look
      </h2>
      <div className="group mt-7 flex overflow-clip select-none [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] motion-reduce:[mask-image:none]">
        {/* Two copies, one after the other, so the loop has no gap. */}
        {[false, true].map((copy) => (
          <ul
            key={String(copy)}
            aria-hidden={copy || undefined}
            className={`flex min-w-full shrink-0 items-center justify-around gap-12 pr-12 motion-safe:animate-slide group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] md:gap-[4.5rem] md:pr-[4.5rem] motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4 motion-reduce:px-5 ${copy ? "motion-reduce:hidden" : ""}`}
          >
            {channels.map(([icon, name, type]) => (
              <li key={name} className={`leading-none whitespace-nowrap text-ink/45 dark:text-ink/50 transition-colors hover:text-red ${type}`}>
                <Link href={`/${name.toLowerCase().replace(" ", "-")}`} prefetch={false} tabIndex={copy ? -1 : undefined} className="flex items-center gap-2.5 py-1 [font-weight:inherit]">
                  <Icon name={icon} className="size-5 shrink-0" />
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
