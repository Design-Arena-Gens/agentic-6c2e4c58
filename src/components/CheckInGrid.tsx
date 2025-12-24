import { emotionalCheckIns } from "@/lib/data/affirmations";

export function CheckInGrid() {
  return (
    <section className="card overflow-hidden">
      <div className="grid gap-8 px-8 py-10 md:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="badge">Emotional support</p>
          <h2 className="section-heading mt-3">Check in with your nervous system</h2>
          <p className="mt-3 text-base text-slate-600">
            Quick prompts to help you name what you feel, regulate your body, and anchor back into the moment when motherhood feels loud.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {emotionalCheckIns.map((item) => (
            <article
              key={item.id}
              className="gradient-border flex h-full flex-col rounded-3xl bg-white/90 p-5 text-slate-800 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-teal-600">{item.emotion}</h3>
              <p className="mt-1 text-sm text-slate-500">{item.subtext}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed">{item.suggestion}</p>
              <div className="mt-5 rounded-2xl bg-peach-50/70 p-3 text-xs text-peach-700">
                {item.anchor}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
