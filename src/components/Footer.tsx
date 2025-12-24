export function Footer() {
  return (
    <footer className="mt-16 rounded-3xl bg-slate-900 px-8 py-10 text-slate-100">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-wide text-teal-300">MumCircle</p>
          <h3 className="mt-2 text-2xl font-semibold">You deserve support that feels like a hug, not a lecture.</h3>
          <p className="mt-3 text-sm text-slate-300">
            Built with perinatal specialists and young mums who wanted somewhere honest, soft, and deeply practical.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-slate-300">
          <p className="font-semibold uppercase tracking-wide text-teal-200">Coming soon</p>
          <p>Community pop-in circles • On-call lactation Q&As • Bite-sized therapist audio notes</p>
          <p>
            Want early access? Drop a note to <a href="mailto:hello@mumcircle.app" className="text-teal-300">hello@mumcircle.app</a>
          </p>
        </div>
      </div>
      <div className="mt-8 flex flex-col gap-3 border-t border-slate-700 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} MumCircle Collective. Made with mums, not algorithms.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-teal-300">Privacy</a>
          <a href="#" className="hover:text-teal-300">Terms</a>
          <a href="#" className="hover:text-teal-300">Support</a>
        </div>
      </div>
    </footer>
  );
}
