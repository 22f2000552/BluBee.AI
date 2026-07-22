"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/Logo";
import NameModal from "@/components/NameModal";
import { getName } from "@/lib/store";

const VALUE_PROPS = [
  {
    num: "01",
    title: "Know where you stand",
    body: "A real score against any role — matched skills in green, gaps in red.",
  },
  {
    num: "02",
    title: "Close the gap, week by week",
    body: "A 4-week plan generated from your actual gaps, not generic advice.",
  },
  {
    num: "03",
    title: "Progress you can prove",
    body: "Connect GitHub. Tasks verify themselves from your shipped code, and your score climbs with evidence.",
  },
];

export default function LandingPage() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);

  function handleStart() {
    const existing = getName();
    if (existing) {
      router.push("/analyzer");
    } else {
      setModalOpen(true);
    }
  }

  function handleNameSaved() {
    router.push("/analyzer");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="px-6 py-5 md:px-10">
        <Logo />
      </header>

      <main className="flex-1 px-6 md:px-10 pb-16">
        <section className="max-w-3xl mx-auto pt-12 md:pt-20">
          <p className="text-xs font-medium tracking-widest text-amber uppercase mb-4">
            Placement-ready, with proof
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-ink leading-tight mb-5">
            Know where you stand.
            <br />
            Prove how far you&apos;ve come.
          </h1>
          <p className="text-lg text-ink/70 leading-relaxed mb-8 max-w-2xl">
            BluBee.AI matches your resume against any role, builds a week-by-week plan from your real gaps — and verifies your progress from the code you actually ship.
          </p>
          <button
            type="button"
            onClick={handleStart}
            className="rounded-xl bg-amber text-white px-6 py-3 text-sm font-medium hover:bg-amber/90 transition-colors"
          >
            Start free — no signup
          </button>
        </section>

        <section className="max-w-4xl mx-auto mt-20 md:mt-28 grid gap-8 md:grid-cols-3">
          {VALUE_PROPS.map(({ num, title, body }) => (
            <div key={num} className="rounded-xl border border-border bg-white p-6">
              <span className="text-xs font-mono text-amber mb-3 block">{num}</span>
              <h2 className="font-display text-xl text-ink mb-2">{title}</h2>
              <p className="text-sm text-ink/65 leading-relaxed">{body}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-border px-6 py-6 text-center text-sm text-ink/50">
        BluBee.AI — Your career, verified.
      </footer>

      <NameModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSaved={handleNameSaved}
      />
    </div>
  );
}
