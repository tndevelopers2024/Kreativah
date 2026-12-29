import Image from "next/image";
import Link from "next/link";
import type { Block } from "@/lib/posts";
import { Icon } from "./icons";

/** Text in which **words** are strong and [words](/services) are a link. */
function Words({ children }: { children: string }) {
  return children.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/).map((part, i) => {
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (link) return <Link key={i} href={link[2]} className="link text-red">{link[1]}</Link>;
    return part.startsWith("**") ? <strong key={i} className="font-semibold text-ink">{part.slice(2, -2)}</strong> : part;
  });
}

function Piece({ block }: { block: Block }) {
  if (typeof block === "string") return <p><Words>{block}</Words></p>;

  if ("list" in block) {
    return (
      <ul className="flex flex-col gap-3">
        {block.list.map((item) => (
          <li key={item} className="relative pl-7 before:absolute before:top-[0.65em] before:left-1 before:size-2 before:rounded-full before:bg-red">
            <Words>{item}</Words>
          </li>
        ))}
      </ul>
    );
  }

  if ("tip" in block) {
    return (
      <div className="flex gap-4 py-2 sm:gap-5 sm:py-3">
        <span aria-hidden className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-red text-white"><Icon name="spark" className="size-5" /></span>
        <p className="font-heading text-[1.1875rem] leading-[1.45] text-ink sm:text-[1.375rem] sm:leading-[1.4]">{block.tip}</p>
      </div>
    );
  }

  if ("rows" in block) {
    return (
      <figure className="glass my-2 rounded-3xl px-5 py-1.5 sm:my-3 sm:px-8 sm:py-3">
        <figcaption className="border-b border-ink/10 py-4 font-heading text-[1.1875rem] leading-snug text-ink sm:text-[1.375rem]">{block.example}</figcaption>
        <dl>
          {block.rows.map(([name, text]) => (
            <div key={name} className="grid gap-x-6 border-b border-ink/10 py-3.5 last:border-0 sm:grid-cols-[2fr_5fr] sm:py-4">
              <dt className="text-red">{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        {block.note && <p className="border-t border-ink/10 py-3.5 text-[0.875rem] text-ash">{block.note}</p>}
      </figure>
    );
  }

  return (
    <figure className="my-2 sm:my-3">
      <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl">
        <Image src={block.photo} alt={block.alt} fill placeholder="blur" sizes="(min-width: 1024px) 41rem, 100vw" className="object-cover" />
      </span>
      <figcaption className="mt-3 text-[0.875rem] leading-snug text-ash">{block.caption}</figcaption>
    </figure>
  );
}

/** The pieces of an article, one under another. */
export function Pieces({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => <Piece key={i} block={block} />);
}
