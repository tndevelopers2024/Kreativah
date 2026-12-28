import Link from "next/link";

const tones = {
  black: "bg-black text-white home:text-paper shadow-[inset_0_1px_0_#ffffff1f,0_6px_18px_-8px_#00000073] hover:bg-red",
  red: "bg-red text-white hover:bg-black",
  white: "bg-white text-black hover:bg-mist",
  soft: "bg-mist text-black hover:bg-white",
};

// Jumps to a #section use a plain link: Next's Link does not scroll again when the address already ends in that section.
export function ButtonLink({ href, tone = "black", children }: { href: string; tone?: keyof typeof tones; children: React.ReactNode }) {
  const Tag = href.includes("#") ? "a" : Link;
  return (
    <Tag href={href} className={`inline-flex h-[34px] items-center rounded-full px-4 text-[13.5px] leading-none font-medium ${tones[tone]}`}>
      {children}
    </Tag>
  );
}
