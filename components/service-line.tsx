import Link from "next/link";
import { serviceCards } from "@/lib/service-cards";
import { Deal } from "./motion";
import { RocketLine } from "./rocket-line";
import { ServicePhoto } from "./service-photo";

/** Eight services on one line, on the home page. */
export function ServiceLine() {
  return (
    <RocketLine route="across">
      <ul className="relative grid grid-cols-2 gap-x-3 gap-y-12 max-sm:gap-y-7 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-16">
        {serviceCards.map((s, i) => (
          // Every second one sits lower, which gives the line its wave.
          <Deal key={s.slug} index={i} across={4} className={`relative flex flex-col items-center ${i % 2 ? "pt-10 lg:pt-20" : "pb-10 lg:pb-20"}`}>
            <ServicePhoto card={s} size="line" />
            <h3 className="mt-4 max-sm:max-w-[8.25rem] font-heading text-[1.125rem] leading-[1.25] text-balance lg:mt-5 lg:text-[1.5rem]">
              {/* The link covers the photo and the words. */}
              <Link href={`/services/${s.slug}`} className="[font-weight:inherit] after:absolute after:inset-0 after:rounded-2xl">{s.service.name}</Link>
            </h3>
            <p className="t-text mt-2 px-2 text-balance">{s.line}</p>
          </Deal>
        ))}
      </ul>
    </RocketLine>
  );
}
