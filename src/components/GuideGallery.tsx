import { mumGuides } from "@/lib/data/guides";

export function GuideGallery() {
  return (
    <section className="card">
      <div className="grid gap-8 px-8 py-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="max-w-xl">
          <p className="badge">Visual how-tos</p>
          <h2 className="section-heading mt-3">Guides grounded in mum realities</h2>
          <p className="mt-3 text-base text-slate-600">
            Swipeable, screenshot-friendly flows crafted with postpartum doulas and real mums. Built to be used one-handed at 2&nbsp;am.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full bg-teal-500" />
              Gentle animations and colour coding to highlight the easy wins first.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full bg-teal-500" />
              Lived-experience captions that translate professional jargon into friend-speak.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full bg-teal-500" />
              Audio notes (coming soon) for hands-free reassurance on the go.
            </li>
          </ul>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {mumGuides.map((guide) => (
            <article
              key={guide.id}
              className="flex h-full flex-col rounded-3xl border border-peach-100 bg-gradient-to-br from-white via-peach-50/60 to-teal-50/60 p-6 shadow-sm"
            >
              <p className="text-xs uppercase tracking-wide text-peach-600">{guide.duration}</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">{guide.title}</h3>
              <p className="mt-2 text-sm font-medium text-teal-600">{guide.focus}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">{guide.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {guide.steps.map((step, index) => (
                  <li key={`${guide.id}-step-${index}`} className="flex gap-2">
                    <span className="font-semibold text-teal-500">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 text-xs uppercase tracking-wide text-peach-500">{guide.visual}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
