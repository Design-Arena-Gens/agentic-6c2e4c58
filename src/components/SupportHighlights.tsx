const highlights = [
  {
    title: "Real voices",
    detail: "Stories from teen, young, and first-time mums feed every answer—no sugar coating, no guilt trips.",
  },
  {
    title: "Expert co-pilots",
    detail: "Sleep consultants, lactation specialists, and perinatal therapists review core guides every quarter.",
  },
  {
    title: "Safe & inclusive",
    detail: "Language that celebrates every family shape. Content reviewed with LGBTQIA+ and culturally diverse mums.",
  },
];

export function SupportHighlights() {
  return (
    <section className="card">
      <div className="grid gap-6 px-8 py-10 md:grid-cols-3">
        {highlights.map((item) => (
          <article key={item.title} className="rounded-3xl bg-white/90 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-teal-600">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
