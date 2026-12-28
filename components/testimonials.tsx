import { reviews } from "@/lib/testimonials";
import { Lead } from "./lead";
import { Rise } from "./motion";

/**
 * Made-up reviews, only for checking the layout on your own computer. The live site never shows them.
 * Real ones go in lib/testimonials.ts, with the client's permission.
 */
const samples = [
  { id: "one", quote: "They asked about our customers before they talked about ads.", name: "Arun Kumar", business: "Sample bakery" },
  { id: "two", quote: "One team for the logo, the website and the posts. Less chasing for me.", name: "Meena Raj", business: "Sample clinic" },
  { id: "three", quote: "The reports are short and in plain words, so I actually read them.", name: "Farhan Ali", business: "Sample furniture store" },
];

export function Testimonials() {
  const waiting = reviews.length === 0;
  // Visitors never see an empty or made-up review. The local preview shows the layout so it can be checked.
  if (waiting && process.env.NODE_ENV === "production") return null;

  const cards = waiting ? samples : reviews.map((r) => ({ id: r.name + r.business, ...r }));

  return (
    <section className="bg-mist" aria-labelledby="reviews">
      <div className="wrap section-y">
        <Rise><h2 id="reviews" className="t-section">
          <span className="block">What</span> <span className="block">clients <span className="text-red">say</span></span>
        </h2></Rise>
        <Lead>Straight from the people we work with, in their own words, about what the job was like from their side.</Lead>
        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Rise as="li" key={c.id} delay={i * 0.08} className={`flex rounded-2xl border-2 bg-white p-8 ${waiting ? "border-dashed border-black/30" : "border-black/10"}`}>
              <figure className="flex flex-col">
                <p aria-hidden className="h-10 font-heading text-7xl leading-none text-red">“</p>
                <blockquote className="t-quote mt-3">{c.quote}</blockquote>
                {/* At the foot of the card, so the names line up whatever the length of the quote. */}
                <figcaption className="mt-auto flex items-center gap-3 pt-6">
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-red text-sm font-semibold text-white">
                    {c.name.split(" ").map((word) => word[0]).slice(0, 2).join("")}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{c.name}</span>
                    <span className="block text-[0.78125rem] text-ash">{c.business}</span>
                  </span>
                </figcaption>
              </figure>
            </Rise>
          ))}
        </ul>
      </div>
    </section>
  );
}
