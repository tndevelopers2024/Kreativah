import { Rise } from "./motion";

/** The parts of a legal page on one sheet of glass: each heading on the left with its words beside it. */
export function LegalSections({ sections }: { sections: { title: string; text: React.ReactNode[] }[] }) {
  return (
    <div className="wrap pb-14 lg:pb-24">
      <Rise className="glass mx-auto max-w-5xl rounded-3xl px-6 py-2 sm:px-10 sm:py-4 lg:px-14">
        {sections.map((s) => (
          <section key={s.title} className="grid gap-x-10 gap-y-2.5 border-b border-ink/10 py-7 last:border-0 md:grid-cols-[4fr_7fr] lg:py-9">
            <h2 className="font-heading text-[1.375rem] leading-[1.25] lg:text-[1.5rem]">{s.title}</h2>
            <div className="flex flex-col gap-3">
              {s.text.map((p, i) => <p key={i} className="text-[1rem] leading-[1.75] text-ash">{p}</p>)}
            </div>
          </section>
        ))}
      </Rise>
    </div>
  );
}
