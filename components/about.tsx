import about from "@/images/about.jpg";
import { ButtonLink } from "./button";
import { Icon, type IconName } from "./icons";
import { Lead } from "./lead";
import { DriftPhoto, Rise } from "./motion";

const aims: { icon: IconName; t: string; d: string }[] = [
  { icon: "search", t: "Get found", d: "On Google, Maps and social media." },
  { icon: "pen", t: "Look worth choosing", d: "Brand, website and pictures that match." },
  { icon: "chat", t: "Hear from customers", d: "Calls, messages and orders." },
];

/** The words run the full height of the photo beside them: heading at the top, the button at the foot. */
export function About() {
  return (
    <section className="bg-paper" aria-labelledby="about">
      <div className="wrap section-y grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col">
          <Rise><h2 id="about" className="t-section">
            <span className="block">About</span> <span className="block"><span className="text-red">Kreativah</span></span>
          </h2></Rise>
          <Lead>Kreativah is a digital marketing agency. We help businesses get found online and look worth choosing.</Lead>
          <ul className="mt-8 mb-8 border-t border-black/10">
            {aims.map((a, i) => (
              <Rise as="li" key={a.t} delay={i * 0.08} className="flex items-center gap-4 border-b border-black/10 py-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white">
                  <Icon name={a.icon} className="size-5 text-red" />
                </span>
                <span>
                  <span className="block font-heading text-[1.0625rem] leading-snug">{a.t}</span>
                  <span className="block text-[0.8125rem] leading-normal text-ash">{a.d}</span>
                </span>
              </Rise>
            ))}
          </ul>
          <div className="mt-auto"><ButtonLink href="#quote">Get a quote</ButtonLink></div>
        </div>
        <DriftPhoto src={about} alt="Hands holding a tablet with a chart that rises month by month, next to a notepad and keyboard" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[3/2] w-full lg:aspect-auto" />
      </div>
    </section>
  );
}
