import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Arrow } from "./icons";
import { Rise } from "./motion";

/** A heading with its last word in red. */
function LastWordRed({ children }: { children: string }) {
  const cut = children.lastIndexOf(" ") + 1;
  return <>{children.slice(0, cut)}<span className="text-red">{children.slice(cut)}</span></>;
}

/**
 * The opening of an inner page, in the manner of the home page: the words on the left and a full photo beside them, which
 * fades into the page under the words. On small screens the photo comes after them. Without a photo the words stand in the middle.
 */
export function PageHero({ title, tagline, lead, photo, focus = "", back, over, children }: {
  title: string;
  /** One line in the heading letters, between the title and the description. */
  tagline?: string;
  lead: string;
  photo?: StaticImageData;
  /** The part of the photo to keep in view, as an object-* class. */
  focus?: string;
  /** The list this page belongs to. */
  back?: { href: string; label: string };
  /** Lies over the foot of the photo. */
  over?: React.ReactNode;
  /** Buttons under the description. */
  children?: React.ReactNode;
}) {
  return (
    <section className={`relative isolate flex flex-col justify-center pt-28 ${photo ? "lg:min-h-[clamp(33rem,70svh,43rem)] lg:pb-14" : `pb-10 lg:pb-14 ${back ? "lg:pt-32" : "lg:pt-40"}`}`}>
      {/* The same soft red light as the home page opening. */}
      <div aria-hidden className={`absolute inset-0 -z-10 ${photo ? "bg-[radial-gradient(60%_55%_at_30%_0%,var(--lamp),transparent)]" : "bg-[radial-gradient(60%_80%_at_50%_0%,var(--lamp),transparent)]"}`} />

      <div className={`wrap ${photo ? "max-lg:text-center" : "text-center"}`}>
        <div className={photo ? "lg:max-w-[41%] xl:max-w-[min(46%,40rem)]" : "mx-auto max-w-4xl"}>
          {back && (
            <Rise>
              <Link href={back.href} className="mb-3 inline-flex items-center gap-2.5 py-2 text-[0.875rem] font-medium text-ash hover:text-red lg:mb-5">
                <Arrow className="rotate-180 text-red" /> {back.label}
              </Link>
            </Rise>
          )}
          <Rise>
            <h1 className="font-heading text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.06] tracking-[-0.035em] lg:text-[clamp(2.75rem,min(5vw,8.8svh),4.5rem)]">
              <LastWordRed>{title}</LastWordRed>
            </h1>
          </Rise>
          {tagline && (
            <Rise delay={0.08}>
              <p className={`mt-5 max-w-[30ch] font-heading text-[clamp(1.25rem,2vw,1.625rem)] leading-[1.3] tracking-[-0.02em] text-balance ${photo ? "max-lg:mx-auto" : "mx-auto"}`}>{tagline}</p>
            </Rise>
          )}
          <Rise delay={0.12}>
            <p className={`max-w-[31rem] text-[15.5px] leading-[1.8] font-medium text-ash ${tagline ? "mt-4" : "mt-6"} ${photo ? "max-lg:mx-auto" : "mx-auto text-balance"}`}>{lead}</p>
          </Rise>
          {children && <Rise delay={0.2} className="mt-8 max-sm:mt-6">{children}</Rise>}
        </div>
      </div>

      {photo && (
        <div className="relative mt-9 h-72 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,rgb(0_0_0/0.12)_5%,rgb(0_0_0/0.5)_11%,rgb(0_0_0/0.88)_17%,black_22%,black_76%,rgb(0_0_0/0.88)_81%,rgb(0_0_0/0.5)_88%,rgb(0_0_0/0.12)_95%,transparent)] sm:h-[26rem] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-20 lg:mt-0 lg:h-auto lg:w-[66%] lg:[mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
          <Image src={photo} alt="" fill loading="eager" placeholder="blur" sizes="(min-width: 1024px) 66vw, 100vw" className={`object-cover ${focus}`} />
          <div className="absolute inset-0 hidden bg-linear-to-r from-paper via-paper/75 via-17% to-transparent to-38% lg:block" />
          {/* Behind the menu. */}
          <div className="absolute inset-x-0 top-0 hidden h-36 bg-linear-to-b from-paper from-40% to-transparent lg:block" />
        </div>
      )}

      {over && <div className="wrap relative lg:absolute lg:inset-x-0 lg:bottom-14">{over}</div>}
    </section>
  );
}
