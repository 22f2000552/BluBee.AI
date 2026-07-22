"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { KEYS, setItem, getAnalysis, getProfile, appendHistory } from "@/lib/store";

const LOADING_LINES = [
  "Reading your resume…",
  "Scoring against role requirements…",
  "Identifying skill gaps…",
  "Building your readiness profile…",
];

export default function AnalyzerPage() {
  const [resumeText, setResumeText] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingLine, setLoadingLine] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    const profile = getProfile();
    if (profile.resumeText) setResumeText(profile.resumeText);
    if (profile.targetRole) setTargetRole(profile.targetRole);
    const existing = getAnalysis();
    if (existing) setResult(existing);
  }, []);

  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setLoadingLine((i) => (i + 1) % LOADING_LINES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [loading]);

  async function handleAnalyze(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, targetRole }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Analysis failed. Please try again.");
        return;
      }

      const hadPrevious = !!getAnalysis();
      const timestamp = new Date().toISOString();
      const analysisRecord = { ...data, timestamp, targetRole };

      setItem(KEYS.profile, { resumeText, targetRole });
      setItem(KEYS.analysis, analysisRecord);
      appendHistory({
        score: data.score,
        timestamp,
        reason: hadPrevious ? "Re-analysis" : "Initial analysis",
      });

      setResult(analysisRecord);
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-ink mb-2">Analyzer</h1>
      <p className="text-sm text-ink/60 mb-8">
        Paste your resume and target role. Get a readiness score with matched skills and gaps.
      </p>

      <form onSubmit={handleAnalyze} className="space-y-4 mb-8">
        <div>
          <label htmlFor="resume" className="block text-sm font-medium text-ink mb-1.5">
            Paste your resume text
          </label>
          <textarea
            id="resume"
            rows={10}
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste plain-text resume content here…"
            className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-amber/30 focus:border-amber resize-y"
          />
        </div>
        <div>
          <label htmlFor="role" className="block text-sm font-medium text-ink mb-1.5">
            Target role
          </label>
          <input
            id="role"
            type="text"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="e.g. ML Engineer"
            className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-amber/30 focus:border-amber"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !resumeText.trim() || !targetRole.trim()}
          className="rounded-xl bg-amber text-white px-6 py-2.5 text-sm font-medium disabled:opacity-40 hover:bg-amber/90 transition-colors"
        >
          {loading ? "Analyzing…" : "Analyze my readiness"}
        </button>
      </form>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 text-gap px-4 py-3 text-sm mb-6">
          {error}
        </div>
      )}

      {loading && (
        <div className="space-y-4">
          <p className="text-sm text-ink/60">
            {LOADING_LINES[loadingLine].replace("{role}", targetRole || "your role")}
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="skeleton h-32 rounded-xl" />
            <div className="skeleton h-32 rounded-xl" />
            <div className="skeleton h-32 rounded-xl" />
          </div>
        </div>
      )}

      {result && !loading && (
        <div className="space-y-6 fade-slide-in">
          <div className="rounded-xl border border-border bg-white p-6">
            <div className="flex items-baseline gap-3 mb-3">
              <span className="font-display text-5xl text-amber">{result.score}</span>
              <span className="text-sm text-ink/50">/ 100 readiness</span>
            </div>
            <p className="text-sm text-ink/70 leading-relaxed">{result.summary}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-6">
              <h2 className="font-display text-lg mb-3">Matched skills</h2>
              <div className="flex flex-wrap gap-2">
                {result.matched_skills?.map((s) => (
                  <span key={s} className="chip-match rounded-full px-3 py-1 text-xs font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-white p-6">
              <h2 className="font-display text-lg mb-3">Gaps to close</h2>
              <ul className="space-y-3">
                {result.gaps?.map((g) => (
                  <li key={g.skill}>
                    <span className="chip-gap rounded-full px-3 py-1 text-xs font-medium inline-block mb-1">
                      {g.skill}
                    </span>
                    <p className="text-xs text-ink/60">{g.why_it_matters}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex gap-3">
            <Link
              href="/dashboard"
              className="rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-medium hover:bg-cream transition-colors"
            >
              View dashboard
            </Link>
            <button
              type="button"
              disabled
              className="rounded-xl bg-amber/40 text-white px-5 py-2.5 text-sm font-medium cursor-not-allowed"
              title="Available in Phase 2"
            >
              Generate my 4-week plan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
