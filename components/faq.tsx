export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return items.map((f, i) => (
    <details key={f.q} id={`faq-${i + 1}`} className="group border-b border-ink/10 last:border-0">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg leading-snug home:t-item [&::-webkit-details-marker]:hidden">
        <span className="text-balance">{f.q}</span>
        <span aria-hidden className="text-4xl leading-none text-red transition-transform duration-450 ease-glide group-open:rotate-45">+</span>
      </summary>
      <p className="max-w-[65ch] pb-7 home:t-text">{f.a}</p>
    </details>
  ));
}
