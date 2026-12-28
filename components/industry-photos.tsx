import Image from "next/image";
import Link from "next/link";
import { industries } from "@/lib/industries";
import { Rise } from "./motion";

/**
 * For large screens: the column span out of 12, the part of the photo to keep in view,
 * and how wide the photo is drawn before cropping (used to pick the right file size).
 */
const layout: Record<string, { span: string; focus: string; vw: number }> = {
  retail: { span: "lg:col-span-5", focus: "object-[54%_50%]", vw: 42 },
  food: { span: "lg:col-span-4", focus: "object-[30%_50%]", vw: 35 },
  healthcare: { span: "lg:col-span-3", focus: "object-[45%_40%]", vw: 26 },
  education: { span: "lg:col-span-3", focus: "object-center", vw: 26 },
  construction: { span: "lg:col-span-5", focus: "object-[66%_50%]", vw: 42 },
  manufacturing: { span: "lg:col-span-4", focus: "object-[45%_60%]", vw: 38 },
  hotels: { span: "lg:col-span-5", focus: "object-center", vw: 42 },
  "professional-services": { span: "lg:col-span-7", focus: "object-[35%_30%]", vw: 59 },
};

export function IndustryPhotos() {
  return (
    <ul className="grid grid-cols-2 gap-y-3 sm:wrap sm:gap-3 lg:grid-cols-12">
      {industries.map((i, n) => {
        const { span, focus, vw } = layout[i.slug];
        return (
          <Rise as="li" key={i.slug} delay={(n % 3) * 0.08} className={`relative sm:overflow-hidden sm:rounded-2xl ${span}`}>
            <span className="relative block aspect-square sm:aspect-[3/2] lg:aspect-auto lg:h-[clamp(19rem,27vw,32rem)]">
              <Image src={i.photo} alt="" fill placeholder="blur" sizes={`(min-width: 1024px) ${vw}vw, (min-width: 640px) 50vw, 75vw`} className={`object-cover ${focus}`} />
            </span>
            <Link href={`/industries#${i.slug}`} aria-label={i.name} className="absolute inset-0 z-10 focus-visible:-outline-offset-3" />
            {/* Under the photo on phones, set into its corner on wider screens. */}
            <span className="t-item block py-3 pr-2 pl-5 text-balance sm:absolute sm:bottom-0 sm:left-0 sm:bg-white sm:px-4 lg:px-6 lg:py-4">
              {i.name}
            </span>
          </Rise>
        );
      })}
    </ul>
  );
}
