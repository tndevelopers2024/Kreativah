import Image from "next/image";
import Link from "next/link";
import photo from "@/images/banner.jpg";
import { ButtonLink } from "./button";
import { ContainerScroll } from "./ui/container-scroll-animation";

/** The photo fills the screen, with the headline in the middle. */
export function Banner() {
  return (
    <section>
      <ContainerScroll
        photo={<Image
          src={photo}
          alt="A team working at laptops, with a line chart on one screen"
          fill
          placeholder="blur"
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 767px) 330vw, 100vw"
          className="object-cover"
          draggable={false}
        />}
      >
        {/* Shade over the photo so the white words stay easy to read. */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-black/60 via-black/55 to-black/70" />

        <div className="flex flex-1 flex-col items-center justify-center px-5 pt-14 text-center">
          <Link href="/#services" className="inline-flex h-7 items-center gap-2.5 rounded-full bg-white/14 pr-[9px] pl-3 font-mono text-[10.5px] leading-none font-medium tracking-[0.06em] uppercase backdrop-blur hover:bg-white/24">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-red" />
            Brand, web and campaigns <span className="max-sm:hidden">in one place</span>
            <span aria-hidden className="text-base leading-none text-white/70">›</span>
          </Link>
          <h1 className="mx-auto mt-[22px] max-w-5xl font-heading text-[clamp(2.5rem,6.3vw,4.125rem)] leading-[1.02] tracking-[-0.03em] max-sm:text-[clamp(2rem,10.8vw,2.5rem)]">
            <span className="sm:block">Digital marketing that</span> <span className="sm:block">brings you <span className="text-red">customers.</span></span>
          </h1>
          <p className="mx-auto mt-[26px] max-w-[25rem] text-[15.5px] leading-[1.8] text-white/85 max-sm:mt-4">
            We get your business found on Google, followed on social media and messaged on WhatsApp.
          </p>
          <div className="mt-[22px] max-sm:mt-4">
            <ButtonLink href="#quote" tone="white">Get a quote</ButtonLink>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
