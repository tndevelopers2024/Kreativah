import { Rise } from "./motion";
import { RocketLine } from "./rocket-line";

/** The steps of a job along a line that a rocket flies as the page is scrolled. On small screens the line runs down the left side. */
export function StepLine({ steps }: { steps: { name: string; detail: string }[] }) {
  return (
    <RocketLine route="launch" className="mx-auto mt-10 max-w-md lg:mt-14 lg:max-w-none">
      <ol className="grid gap-y-9 lg:grid-cols-4 lg:gap-x-8">
        {steps.map((s, i) => (
          // Every second one sits lower, which gives the line its wave.
          <Rise as="li" key={s.name} delay={i * 0.08} className={`grid grid-cols-[3.75rem_1fr] gap-x-4 lg:flex lg:flex-col lg:items-center lg:text-center ${i % 2 ? "lg:pt-16" : "lg:pb-16"}`}>
            <span data-stop aria-hidden className="grid size-15 place-items-center self-start rounded-full border-4 border-paper bg-red font-heading text-lg text-white lg:size-20 lg:self-auto lg:text-[1.375rem]">0{i + 1}</span>
            <div className="max-lg:pt-2.5 lg:mt-5">
              <h3 className="font-heading text-[1.375rem] leading-tight lg:text-[1.625rem]">{s.name}</h3>
              <p className="t-text mt-2 max-w-[34ch] lg:mt-3 lg:max-w-[28ch]">{s.detail}</p>
            </div>
          </Rise>
        ))}
      </ol>
    </RocketLine>
  );
}
