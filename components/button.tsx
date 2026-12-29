import Link from "next/link";
import { Arrow } from "./icons";

const tones = {
  ink: "bg-ink text-paper shadow-[inset_0_1px_0_#ffffff1f,0_6px_18px_-8px_#00000073] hover:bg-red hover:text-white",
  red: "bg-red text-white hover:bg-ink hover:text-paper",
  white: "bg-white text-black hover:bg-mist hover:text-ink",
  soft: "bg-mist text-ink hover:bg-paper",
};

// Jumps to a #section use a plain link: Next's Link does not scroll again when the address already ends in that section.
export function ButtonLink({ href, tone = "ink", children }: { href: string; tone?: keyof typeof tones; children: React.ReactNode }) {
  const Tag = href.includes("#") ? "a" : Link;
  return (
    <Tag href={href} className={`inline-flex h-[34px] items-center rounded-full px-4 text-[13.5px] leading-none font-medium ${tones[tone]}`}>
      {children}
    </Tag>
  );
}

const pill = {
  ink: { look: "bg-ink text-paper hover:bg-red hover:text-white", dot: "bg-paper text-ink" },
  /** Stays white in the dark look too, for a button on red. */
  white: { look: "bg-white text-black hover:bg-black hover:text-white", dot: "bg-black text-white" },
};
const pillShape = "inline-flex h-12 cursor-pointer items-center gap-4 rounded-full pr-1.5 pl-6 text-[0.875rem] font-medium whitespace-nowrap";
const Dot = ({ tone }: { tone: keyof typeof pill }) => <span aria-hidden className={`grid size-9 place-items-center rounded-full text-lg ${pill[tone].dot}`}><Arrow /></span>;

/** The main button of a page: a large pill with an arrow in a circle at its end. */
export function PillLink({ href, tone = "ink", children }: { href: string; tone?: keyof typeof pill; children: React.ReactNode }) {
  const Tag = href.includes("#") ? "a" : Link;
  return <Tag href={href} className={`${pillShape} ${pill[tone].look}`}>{children}<Dot tone={tone} /></Tag>;
}

/** The same pill, to send a form. */
export function PillButton({ children }: { children: React.ReactNode }) {
  return <button type="submit" className={`${pillShape} ${pill.ink.look}`}>{children}<Dot tone="ink" /></button>;
}
