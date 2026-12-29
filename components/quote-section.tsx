import Image from "next/image";
import night from "@/images/closing.jpg";
import { Icon } from "./icons";
import { Lead } from "./lead";
import { OpenUp, Rise } from "./motion";
import { QuoteStart } from "./quote-start";

const channels = [
  { icon: "search", label: "Google search" },
  { icon: "heart", label: "Social media" },
  { icon: "chat", label: "WhatsApp" },
] as const;

/** The closing picture: a customer on the phone at night, with the invitation in the middle of it. `service` is ticked beforehand in the full form. */
export function QuoteSection({ service }: { service?: string }) {
  return (
    <section id="quote" className="px-3 pb-10 sm:px-6 lg:pb-6" aria-labelledby="quote-title">
      <OpenUp className="relative isolate flex min-h-[max(34rem,86svh)] max-sm:min-h-[36rem] flex-col items-center justify-center overflow-hidden rounded-2xl bg-black px-3 sm:px-[22px] py-10 text-center text-white">
        {/* Wider than the panel on big screens, which moves the person clear of the words. */}
        <div className="absolute inset-y-0 left-0 -z-20 w-full lg:w-[122%]">
          <Image src={night} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 130vw, 250vw" className="object-cover object-[70%_center] lg:object-[center_42%]" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/40 to-black/75 max-lg:via-black/55" />

        <Rise>
          <p className="flex items-center justify-center gap-2 t-label text-white max-sm:text-xs">
            <span aria-hidden className="size-2 rounded-full bg-red" />
            Talk to us
          </p>
          <h2 id="quote-title" className="t-closing mt-[22px]">
            <span className="block">Tell us what</span> <span className="block">you need to <span className="text-red">sell.</span></span>
          </h2>
        </Rise>
        <Rise delay={0.12} className="flex w-full flex-col items-center">
          <Lead className="!text-white/80">Send a few lines about your business. We will come back with questions, a suggested plan and a quote.</Lead>
          <QuoteStart service={service} />
          <ul className="mt-[18px] flex flex-wrap justify-center gap-x-[23px] gap-y-2 font-mono text-[10.5px] font-medium tracking-[0.08em] max-sm:gap-x-4 max-sm:text-xs max-sm:tracking-normal text-white/70 uppercase">
            {channels.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <Icon name={c.icon} className="size-3" />
                {c.label}
              </li>
            ))}
          </ul>
        </Rise>
      </OpenUp>
    </section>
  );
}
