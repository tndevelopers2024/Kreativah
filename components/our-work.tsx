import construction from "@/images/construction.jpg";
import education from "@/images/education.jpg";
import food from "@/images/food.jpg";
import healthcare from "@/images/healthcare.jpg";
import retail from "@/images/retail.jpg";
import { projects } from "@/lib/work";
import { PillLink } from "./button";
import { Lead } from "./lead";
import { Rise } from "./motion";
import { HoverStack, type StackCard } from "./ui/hover-stack";

/**
 * Made-up projects, only for checking the layout on your own computer. The live site never shows them.
 * Real ones go in lib/work.ts, with the client's permission.
 */
const samples: StackCard[] = [
  { title: "Menu and food photos", text: "Sample restaurant", note: "One shoot for the menu, the page and the board outside.", image: food },
  { title: "A new online shop", text: "Sample store", note: "Browse, pay and track an order from a phone.", image: retail },
  { title: "Found on Google Maps", text: "Sample clinic", note: "Listing, reviews and opening hours put right.", image: healthcare },
  { title: "Admission campaign", text: "Sample school", note: "Ads and a page that answer what parents ask.", image: education },
  { title: "Brand and site boards", text: "Sample builder", note: "A logo, colours and boards for every site.", image: construction },
];

/** Every project as a card. Visitors never see made-up work: on the live site this is empty until there is a real project. */
export const workCards: StackCard[] =
  projects.length > 0
    ? projects.map((p) => ({ title: p.title, text: p.client, note: p.summary, image: p.image, alt: p.alt }))
    : process.env.NODE_ENV === "production" ? [] : samples;

/** The first five projects as a pile of cards that fans out. */
export function OurWork() {
  if (workCards.length === 0) return null;

  return (
    <section className="wrap section-y overflow-x-clip text-center" aria-labelledby="work">
      <Rise><h2 id="work" className="t-section">
        Our <span className="text-red">work</span>
      </h2></Rise>
      <Lead className="mx-auto">A few of the projects we have finished, and who they were for.</Lead>
      <div className="mt-10 max-sm:mt-6">
        <HoverStack cards={workCards.slice(0, 5)} size="large" swipe />
      </div>
      <Rise className="mt-12 flex justify-center max-sm:mt-7">
        <PillLink href="/work">See all work</PillLink>
      </Rise>
    </section>
  );
}
