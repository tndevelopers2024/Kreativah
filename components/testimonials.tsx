import education from "@/images/education.jpg";
import food from "@/images/food.jpg";
import healthcare from "@/images/healthcare.jpg";
import hotels from "@/images/hotels.jpg";
import shoot from "@/images/photoshoot-close.jpg";
import retail from "@/images/retail.jpg";
import { reviews } from "@/lib/testimonials";
import { Lead } from "./lead";
import { Rise } from "./motion";
import { ReviewSlider } from "./review-slider";

/**
 * Made-up reviews, only for checking the layout on your own computer. The live site never shows them.
 * Real ones go in lib/testimonials.ts, with the client's permission.
 */
const samples = [
  { id: "one", quote: "They asked about our customers before they talked about ads.", name: "Arun Kumar", business: "Sample food brand", photo: food },
  { id: "two", quote: "One team for the logo, the website and the posts. Less chasing for me.", name: "Meena Raj", business: "Sample clinic", photo: healthcare },
  { id: "three", quote: "The reports are short and in plain words, so I actually read them.", name: "Farhan Ali", business: "Sample clothing shop", photo: retail },
  { id: "four", quote: "The photos from one day covered our menu, our page and the board outside.", name: "Divya Sekar", business: "Sample restaurant", photo: shoot },
  { id: "five", quote: "Parents now find the admission details without ringing us first.", name: "Joseph Antony", business: "Sample school", photo: education },
  { id: "six", quote: "We agreed the price in writing, and that is what we paid.", name: "Priya Nair", business: "Sample hotel", photo: hotels },
];

export function Testimonials() {
  const waiting = reviews.length === 0;
  // Visitors never see an empty or made-up review. The local preview shows the layout so it can be checked.
  if (waiting && process.env.NODE_ENV === "production") return null;

  const cards = waiting ? samples : reviews.map((r) => ({ id: r.name + r.business, ...r }));

  return (
    <section aria-labelledby="reviews" className="relative isolate">
      {/* The plain page colour behind the cards. It fades at both ends, so the page's red light has no hard edge. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-paper [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" />
      <div className="section-y">
        <div className="wrap text-center">
          <Rise><h2 id="reviews" className="t-section">
            What clients <span className="text-red">say</span>
          </h2></Rise>
          <Lead className="mx-auto">Straight from the people we work with, in their own words, about what the job was like from their side.</Lead>
        </div>
        {/* As wide as the screen, so the cards at the sides run off its edges. */}
        <Rise delay={0.1}><ReviewSlider cards={cards} /></Rise>
      </div>
    </section>
  );
}
