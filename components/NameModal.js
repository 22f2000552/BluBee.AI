"use client";

import { useEffect, useState } from "react";
import { setItem, KEYS } from "@/lib/store";

export default function NameModal({ open, onClose, onSaved }) {
  const [name, setName] = useState("");

  useEffect(() => {
    if (open) setName("");
  }, [open]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setItem(KEYS.name, trimmed);
    onSaved?.(trimmed);
    onClose?.();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/30 px-4">
      <div className="w-full max-w-md rounded-xl border border-border bg-white p-6 shadow-sm">
        <h2 className="font-display text-2xl text-ink mb-1">What should we call you?</h2>
        <p className="text-sm text-ink/60 mb-5">We&apos;ll personalize your dashboard and coach.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your first name"
            autoFocus
            className="w-full rounded-lg border border-border px-4 py-2.5 text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-amber/30 focus:border-amber mb-4"
          />
          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full rounded-lg bg-amber text-white py-2.5 text-sm font-medium disabled:opacity-40 hover:bg-amber/90 transition-colors"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
