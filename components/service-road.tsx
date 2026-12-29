import Link from "next/link";
import { serviceCards } from "@/lib/service-cards";
import { Arrow } from "./icons";
import { Rise } from "./motion";
import { RocketLine } from "./rocket-line";
import { ServicePhoto } from "./service-photo";

/**
 * Every service with what it covers, on the Services page. The photos stand left and right in turn, and the red line winds
 * down between them. On phones they are one column, with the words beside each photo.
 */
export function ServiceRoad() {
  return (
    <RocketLine route="down">
      <ul className="flex flex-col gap-11 sm:gap-16 lg:gap-20">
        {serviceCards.map((card, i) => (
          <li key={card.slug} className="relative grid grid-cols-[7rem_1fr] items-center gap-x-5 sm:grid-cols-12 sm:gap-x-0">
            <Rise className={`flex sm:col-span-5 sm:row-start-1 sm:justify-center ${i % 2 ? "sm:col-start-8" : "sm:col-start-1"}`}>
              <ServicePhoto card={card} size="road" />
            </Rise>
            <Rise delay={0.08} className={`sm:row-start-1 lg:col-span-4 ${i % 2 ? "sm:col-span-6 sm:col-start-2 lg:col-start-3" : "sm:col-span-7 sm:col-start-6 lg:col-start-7"}`}>
              <h2 className="font-heading text-[1.25rem] leading-[1.2] sm:text-[clamp(1.625rem,2.9vw,2.5rem)] sm:leading-[1.12]">
                {/* The link covers the photo and the words. */}
                <Link href={`/services/${card.slug}`} className="[font-weight:inherit] after:absolute after:inset-0 after:rounded-3xl">{card.service.name}</Link>
              </h2>
              <p className="t-text mt-1.5 sm:hidden">{card.line}</p>
              <p className="t-lead mt-3 max-w-[42ch] max-sm:hidden">{card.service.headline}.</p>
              <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-1.5 text-[0.875rem] leading-snug max-lg:hidden">
                {card.service.includes.map((item) => (
                  <li key={item.name} className="flex gap-2"><span aria-hidden className="text-red">✓</span> {item.name}</li>
                ))}
              </ul>
              <span aria-hidden className="mt-2 inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-red sm:mt-5 sm:text-[0.875rem]">View details <Arrow /></span>
            </Rise>
          </li>
        ))}
      </ul>
    </RocketLine>
  );
}
