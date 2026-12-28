import { Icon, type IconName } from "./icons";
import { Lead } from "./lead";
import { Rise } from "./motion";

const reasons: { t: string; d: string; icon: IconName }[] = [
  { t: "Built for the phone", d: "Your customers search, compare and message on a phone, so every page, post and ad is designed there first.", icon: "phone" },
  { t: "Judged by enquiries", d: "We count calls, messages and orders. Likes are welcome, but they are not the goal.", icon: "target" },
  { t: "Start with one thing", d: "Begin with a single service. We suggest the next one only when the first is earning its place.", icon: "flag" },
  { t: "Plain words", d: "You get plans and reports you can read in a few minutes, without marketing jargon.", icon: "pen" },
  { t: "Ready for AI search", d: "We write clear, specific pages that both Google and AI assistants can quote.", icon: "search" },
];

export function WhyUs() {
  return (
    <section className="bg-mist" aria-labelledby="why">
      <div className="wrap section-y">
        <Rise><h2 id="why" className="t-section">
          <span className="block">Why choose</span> <span className="block"><span className="text-red">Kreativah?</span></span>
        </h2></Rise>
        <Lead>We plan around your business, not a ready-made package. Here is what that means once the work starts.</Lead>
        {/* Three cards, then two wider ones. */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {reasons.map((r, i) => (
            <Rise as="li" key={r.t} delay={(i % 3) * 0.08} className={`rounded-2xl bg-white p-7 lg:p-9 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === reasons.length - 1 ? "sm:col-span-2" : ""}`}>
              <Icon name={r.icon} className="size-9 text-red" />
              <h3 className="t-card mt-6">{r.t}</h3>
              <p className="t-text mt-2 max-w-[44ch]">{r.d}</p>
            </Rise>
          ))}
        </ul>
      </div>
    </section>
  );
}
