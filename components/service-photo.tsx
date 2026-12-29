import Image from "next/image";
import type { ServiceCard } from "@/lib/service-cards";
import { Icon } from "./icons";

/** The white ring round the photo, and the badge on its edge. */
const sizes = {
  // The home page.
  line: { ring: "size-32 p-1.5 sm:size-44 lg:size-52 lg:p-2.5", badge: "right-1 bottom-1 size-10 border-4 lg:right-2 lg:bottom-2 lg:size-14", icon: "size-4 lg:size-6" },
  // The Services page.
  road: { ring: "size-28 p-1.5 sm:size-52 lg:size-80 lg:p-3", badge: "right-0 bottom-0 size-9 border-4 sm:right-2 sm:bottom-2 sm:size-14 lg:right-5 lg:bottom-5 lg:size-18 lg:border-[6px]", icon: "size-3.5 sm:size-6 lg:size-7" },
  // Beside a few words on a card.
  card: { ring: "size-24 sm:size-32", badge: "-right-0.5 -bottom-0.5 size-9 border-[3px] sm:right-0 sm:bottom-0 sm:size-11", icon: "size-3.5 sm:size-[1.125rem]" },
};

/** A service's photo in a circle, with its icon in red on the edge. `data-stop` is where a RocketLine passes behind it. */
export function ServicePhoto({ card, size }: { card: ServiceCard; size: keyof typeof sizes }) {
  const { ring, badge, icon } = sizes[size];
  return (
    <span data-stop className={`relative block shrink-0 rounded-full bg-paper ${ring}`}>
      <span className="relative block size-full overflow-hidden rounded-full">
        <Image src={card.photo} alt="" fill placeholder="blur" sizes="400px" className={`object-cover ${card.focus}`} />
      </span>
      <span aria-hidden className={`absolute grid place-items-center rounded-full border-paper bg-red text-white ${badge}`}>
        <Icon name={card.icon} className={icon} />
      </span>
    </span>
  );
}
