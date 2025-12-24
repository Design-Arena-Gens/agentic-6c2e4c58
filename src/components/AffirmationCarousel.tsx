"use client";

import { useEffect, useState } from "react";
import { affirmations } from "@/lib/data/affirmations";

export function AffirmationCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % affirmations.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  const active = affirmations[index];

  return (
    <section className="card overflow-hidden">
      <div className="sparkle-bg relative px-8 py-10">
        <div className="max-w-xl">
          <p className="badge">Gentle reminders</p>
          <h2 className="section-heading mt-3">Affirmations that land</h2>
          <p className="mt-3 text-base text-slate-600">
            Save and replay compassion whispers from mums and perinatal therapists. Let your nervous system borrow their calm on the hard days.
          </p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-[1.1fr_auto] md:items-end">
          <blockquote className="rounded-3xl bg-white/90 p-8 text-lg leading-relaxed text-slate-800 shadow-lg">
            “{active.message}”
            <footer className="mt-6 text-sm font-medium uppercase tracking-wide text-peach-600">
              {active.cue}
            </footer>
          </blockquote>
          <div className="flex justify-center gap-2">
            {affirmations.map((item, i) => (
              <button
                key={item.id}
                aria-label={`Show affirmation ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 w-8 rounded-full transition ${
                  i === index ? "bg-teal-500" : "bg-peach-200 hover:bg-peach-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
