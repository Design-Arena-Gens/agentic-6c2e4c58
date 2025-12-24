import { mumQuestions } from "@/lib/data/questions";

export function QuestionDeck() {
  return (
    <section className="card relative overflow-hidden bg-white/80">
      <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-br from-peach-50/60 via-white to-teal-50/50 blur-3xl" />
      <div className="relative grid gap-8 px-8 py-10">
        <header className="max-w-2xl">
          <p className="badge">Real-talk answers</p>
          <h2 className="section-heading mt-3">Questions young mums actually ask</h2>
          <p className="mt-3 text-base text-slate-600">
            Honest, non-judgmental guidance drawn from lactation consultants, perinatal therapists, and mum-to-mum lived experience notes.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          {mumQuestions.map((item) => (
            <article key={item.id} className="rounded-3xl border border-peach-100/70 bg-white/90 p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-teal-500">
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-teal-50 px-2 py-1 text-[11px] text-teal-600">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.question}</h3>
              <p className="mt-2 text-sm text-slate-500">{item.context}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">{item.answer}</p>
              <blockquote className="mt-5 rounded-2xl bg-peach-50/80 p-4 text-sm italic text-peach-700">
                “{item.mumVoice}”
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
