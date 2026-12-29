import Image from "next/image";
import Link from "next/link";
import improve from "@/images/how-improve.jpg";
import make from "@/images/how-make.jpg";
import plan from "@/images/how-plan.jpg";
import talk from "@/images/how-talk.jpg";
import { Arrow } from "./icons";
import { Deal, Rise } from "./motion";

/** The photo (square, as it is shown in a circle) and the short promise under each step, in the order the steps are given. */
const extras = [
  { photo: talk, point: "No brief needed" },
  { photo: plan, point: "Price in writing" },
  { photo: make, point: "Changes made early" },
  { photo: improve, point: "Plain reports" },
];

/** Numbered steps along a line, each with a round photo set into the top of its card. */
export function HowItWorks({ steps, children }: { steps: { t: string; d: string }[]; children: React.ReactNode }) {
  return (
    <div className="wrap section-y text-center">
      {children}

      <ol className="mt-14 grid gap-x-5 gap-y-12 max-sm:mt-8 max-sm:gap-y-3 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((s, i) => {
          const { photo, point } = extras[i];
          return (
            <Deal key={s.t} index={i} across={4} className="relative flex flex-col items-center max-sm:glass max-sm:flex-row max-sm:!items-start max-sm:gap-4 max-sm:rounded-2xl max-sm:p-4 max-sm:text-left">
              {/* The line runs from the middle of the first number to the middle of the last, across the gaps. */}
              <span aria-hidden className={`absolute top-8 hidden h-px bg-ink/15 xl:block ${i === 0 ? "left-1/2" : "-left-2.5"} ${i === steps.length - 1 ? "right-1/2" : "-right-2.5"}`} />
              <span aria-hidden className="relative grid size-16 place-items-center rounded-full bg-red font-heading text-lg text-white max-sm:absolute max-sm:top-3 max-sm:left-3 max-sm:z-20 max-sm:size-8 max-sm:border-2 max-sm:border-card max-sm:text-xs">0{i + 1}</span>
              <span aria-hidden className="h-12 w-px bg-ink/15 max-sm:hidden" />
              <span className="relative z-10 block size-48 shrink-0 overflow-hidden max-sm:size-24 rounded-full border-4 border-paper">
                <Image src={photo} alt="" fill placeholder="blur" sizes="400px" className="object-cover" />
              </span>
              <div className="flex w-full grow flex-col sm:-mt-24 sm:glass sm:rounded-2xl sm:pt-32">
                <h3 className="font-heading text-[1.375rem] leading-tight sm:px-6 sm:text-[1.625rem]">{s.t}</h3>
                <p className="t-text max-w-[34ch] max-sm:mt-1 max-sm:mb-2 max-sm:!leading-[1.6] sm:mx-auto sm:mt-4 sm:mb-7 sm:px-6">{s.d}</p>
                <p className="mt-auto flex items-center gap-2 text-[0.875rem] font-semibold max-sm:text-[0.8125rem] sm:justify-center sm:border-t sm:border-ink/10 sm:px-4 sm:py-5">
                  <span aria-hidden className="text-red">✓</span> {point}
                </p>
              </div>
            </Deal>
          );
        })}
      </ol>

      <Rise className="mx-auto mt-10 flex w-fit flex-row items-center gap-x-8 glass rounded-[2.5rem] p-2 pr-10 max-sm:mt-3 max-sm:grid max-sm:w-full max-sm:grid-cols-[auto_1fr] max-sm:gap-x-4 max-sm:rounded-2xl max-sm:p-4 max-sm:text-left">
        <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-full bg-red max-sm:row-span-2 max-sm:size-14">
          <svg viewBox="0 0 24 24" className="size-6 fill-white"><path d="M13.5 2 5 13.5h6L10.5 22 19 10.5h-6z" /></svg>
        </span>
        <span className="font-medium max-sm:text-[0.9375rem] max-sm:leading-snug">One team from the first talk to the report.</span>
        <Link href="/services" className="inline-flex items-center gap-2 text-[0.875rem] font-semibold text-red uppercase hover:text-ink max-sm:py-2.5 max-sm:text-[0.8125rem]">
          See all services <Arrow />
        </Link>
      </Rise>
    </div>
  );
}
