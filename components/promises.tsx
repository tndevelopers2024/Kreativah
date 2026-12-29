import { promises } from "@/lib/promises";
import { Lead } from "./lead";
import { Rise } from "./motion";
import { HoverStack } from "./ui/hover-stack";

/** "What you can hold us to", on the About page. */
export function Promises() {
  return (
    <section className="wrap section-y overflow-x-clip text-center" aria-labelledby="promises">
      <Rise><h2 id="promises" className="t-section">
        What you can hold us <span className="text-red">to</span>
      </h2></Rise>
      <Lead className="mx-auto">Five promises that stay the same on every job, whether you take one service or all eight of them.</Lead>
      <div className="mt-10 max-sm:mt-6">
        <HoverStack cards={promises} swipe />
      </div>
    </section>
  );
}
