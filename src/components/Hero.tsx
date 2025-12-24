import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-peach-100 via-white to-teal-50 p-10 md:p-16">
      <div className="absolute -right-16 -top-10 h-64 w-64 rounded-full bg-peach-200/50 blur-3xl" />
      <div className="absolute -bottom-12 -left-10 h-72 w-72 rounded-full bg-teal-200/50 blur-3xl" />
      <div className="relative z-10 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="space-y-6">
          <span className="badge bg-white text-peach-600">
            MumCircle • Built with real lived wisdom
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
            Honest answers, soft support, and visual guides for the beautifully messy newborn months.
          </h1>
          <p className="text-lg text-slate-600">
            Designed for first-time and young mums who crave reassurance without the judgement. Explore real-talk Q&As, emotional check-ins, and a gentle AI coach that sounds like a wise best friend.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#chat"
              className="inline-flex items-center justify-center rounded-full bg-teal-500 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-glow transition hover:bg-teal-600"
            >
              Open coach chat
            </a>
            <a
              href="#guides"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-600 transition hover:border-teal-200 hover:text-teal-600"
            >
              Browse calm guides
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/80 p-4 text-center shadow-sm">
              <p className="text-3xl font-semibold text-peach-600">120+</p>
              <p className="text-xs uppercase tracking-wide text-slate-500">lived experience notes</p>
            </div>
            <div className="rounded-2xl bg-white/80 p-4 text-center shadow-sm">
              <p className="text-3xl font-semibold text-peach-600">24/7</p>
              <p className="text-xs uppercase tracking-wide text-slate-500">gentle AI reassurance</p>
            </div>
            <div className="rounded-2xl bg-white/80 p-4 text-center shadow-sm">
              <p className="text-3xl font-semibold text-peach-600">Real talk</p>
              <p className="text-xs uppercase tracking-wide text-slate-500">no judgement, just care</p>
            </div>
          </div>
        </div>
        <div className="relative hidden aspect-[3/4] overflow-hidden rounded-3xl bg-white shadow-2xl shadow-peach-200/80 lg:block">
          <div className="absolute inset-0 bg-gradient-to-t from-peach-100/40 via-transparent to-teal-100/30" />
          <Image
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
            alt="Young mum cuddling her newborn baby with a soft smile"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 p-4 text-sm text-slate-700 shadow-lg">
            "It's like texting the calmest friend who has been in the trenches." — Tia, new mum at 21
          </div>
        </div>
      </div>
    </section>
  );
}
