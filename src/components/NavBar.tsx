export function NavBar() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/60 bg-white/80 px-6 py-3 shadow-sm backdrop-blur">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-peach-400 to-teal-400 text-white font-semibold">
          MC
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-800">MumCircle</p>
          <p className="text-xs text-slate-500">Real-talk, heart-first support</p>
        </div>
      </div>
      <nav className="hidden items-center gap-4 text-sm text-slate-600 md:flex">
        <a href="#questions" className="hover:text-teal-600">Q&A</a>
        <a href="#guides" className="hover:text-teal-600">Visual guides</a>
        <a href="#emotions" className="hover:text-teal-600">Emotional check-ins</a>
        <a href="#chat" className="hover:text-teal-600">AI coach</a>
      </nav>
      <a
        href="#download"
        className="hidden rounded-full bg-teal-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-sm transition hover:bg-teal-600 md:inline-flex"
      >
        Add to home screen
      </a>
    </header>
  );
}
