export function DownloadBanner() {
  return (
    <section id="download" className="card overflow-hidden bg-gradient-to-r from-peach-200/80 via-peach-100/80 to-teal-100/80">
      <div className="px-8 py-10 md:px-12 md:py-14">
        <div className="grid gap-6 md:grid-cols-[1.15fr_auto] md:items-center">
          <div>
            <p className="badge bg-white text-peach-600">Save to your phone</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">Turn MumCircle into a pocket app</h2>
            <p className="mt-3 max-w-2xl text-base text-slate-700">
              Add MumCircle to your home screen for one-tap access during night feeds. Works offline for saved guides and your chat history.
            </p>
            <ol className="mt-5 space-y-2 text-sm text-slate-700">
              <li>1. Tap the share icon in your mobile browser.</li>
              <li>2. Choose “Add to Home Screen”.</li>
              <li>3. Confirm. You now have a gentle companion by your side.</li>
            </ol>
          </div>
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-white/90 p-6 text-center shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-wide text-peach-600">Keep the village close</p>
            <p className="text-3xl font-semibold text-slate-900">Scan &amp; save</p>
            <div className="flex h-32 w-32 items-center justify-center rounded-2xl border-8 border-peach-100 bg-gradient-to-br from-teal-100 to-peach-100 text-xs uppercase text-teal-600">
              QR placeholder
            </div>
            <p className="text-xs text-slate-500">QR code auto-generates after launch.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
