import { CountUp, GrowBar } from "./motion";

const months = [
  { m: "Jan", v: 71 },
  { m: "Feb", v: 92 },
  { m: "Mar", v: 88 },
  { m: "Apr", v: 124 },
  { m: "May", v: 117 },
  { m: "Jun", v: 163 },
];
const top = Math.max(...months.map((x) => x.v));

/** A sample of the monthly report. The numbers are made up and the card says so. */
export function Report() {
  return (
    <figure className="glass rounded-2xl p-6 text-ink sm:p-8">
      <figcaption>
        <span className="t-card block">June report for Your Business</span>
        <span className="t-note mt-1 block">Example, with made-up numbers</span>
      </figcaption>
      <dl className="mt-6 grid grid-cols-3 gap-4">
        {([["Calls", 38], ["WhatsApp messages", 104], ["Website forms", 21]] as const).map(([name, value]) => (
          <div key={name} className="flex flex-col justify-between gap-1">
            <dt className="t-nav">{name}</dt>
            <dd className="t-stat"><CountUp value={value} /></dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-[0.84375rem] font-semibold">Enquiries each month</p>
      <ol aria-hidden className="mt-3 flex h-44 items-end border-b border-ink/25 pt-7">
        {months.map(({ m, v }, i) => (
          <li key={m} className="group flex h-full flex-1 items-end justify-center">
            <span className="relative w-6" style={{ height: `${(v / top) * 100}%` }}>
              <GrowBar delay={i * 0.07} className="absolute inset-0 rounded-t bg-red" />
              <span className={`absolute inset-x-[-0.5rem] bottom-full pb-1 text-center font-mono text-[0.6875rem] leading-none font-medium ${i === months.length - 1 ? "" : "opacity-0 group-hover:opacity-100"}`}>{v}</span>
            </span>
          </li>
        ))}
      </ol>
      <div aria-hidden className="mt-2 flex font-mono text-[0.65625rem] font-medium text-[#686b67] dark:text-ash">
        {months.map(({ m }) => <span key={m} className="flex-1 text-center">{m}</span>)}
      </div>
      {/* A table ignores the 1px width of sr-only, so the wrapper carries it. */}
      <div className="sr-only">
        <table className="[&_th]:font-medium">
          <caption>Enquiries each month, example</caption>
          <thead><tr><th>Month</th><th>Enquiries</th></tr></thead>
          <tbody>{months.map(({ m, v }) => <tr key={m}><td>{m}</td><td>{v}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="t-text mt-6 border-t border-ink/15 pt-4">What did not work: the video ad in May. We stopped it.</p>
    </figure>
  );
}
