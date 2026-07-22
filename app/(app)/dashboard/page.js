"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ScoreRing from "@/components/ScoreRing";
import { getName, getProfile, getAnalysis, getHistory } from "@/lib/store";

export default function DashboardPage() {
  const [name, setName] = useState("");
  const [profile, setProfile] = useState({ resumeText: "", targetRole: "" });
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setName(getName());
    setProfile(getProfile());
    setAnalysis(getAnalysis());
    setHistory(getHistory());
  }, []);

  const score = analysis?.score ?? 0;

  if (!analysis) {
    return (
      <div>
        <h1 className="font-display text-3xl text-ink mb-2">
          {name ? `Hey ${name}` : "Hey there"}
        </h1>
        <div className="rounded-xl border border-border bg-white p-8 mt-8 text-center">
          <p className="text-ink/70 mb-4">No analysis yet. Start by pasting your resume.</p>
          <Link
            href="/analyzer"
            className="inline-block rounded-lg bg-amber text-white px-5 py-2.5 text-sm font-medium hover:bg-amber/90 transition-colors"
          >
            Start by analyzing your fit →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-ink mb-1">
        {name ? `Hey ${name}` : "Hey there"}
      </h1>
      {profile.targetRole && (
        <p className="font-mono text-sm text-amber mb-8">Goal: {profile.targetRole}</p>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Score ring */}
        <div className="rounded-xl border border-border bg-white p-6 flex flex-col items-center justify-center">
          <ScoreRing score={score} />
          {analysis.summary && (
            <p className="text-sm text-ink/65 text-center mt-4 leading-relaxed">{analysis.summary}</p>
          )}
        </div>

        {/* Top gaps */}
        <div className="rounded-xl border border-border bg-white p-6">
          <h2 className="font-display text-lg text-ink mb-4">Your top gaps</h2>
          <div className="flex flex-wrap gap-2">
            {analysis.gaps?.length ? (
              analysis.gaps.map((g) => (
                <span key={g.skill} className="chip-gap rounded-full px-3 py-1 text-xs font-medium">
                  {g.skill}
                </span>
              ))
            ) : (
              <p className="text-sm text-ink/50">No major gaps identified.</p>
            )}
          </div>
        </div>

        {/* Matched skills */}
        <div className="rounded-xl border border-border bg-white p-6">
          <h2 className="font-display text-lg text-ink mb-4">Matched skills</h2>
          <div className="flex flex-wrap gap-2">
            {analysis.matched_skills?.length ? (
              analysis.matched_skills.map((skill) => (
                <span key={skill} className="chip-match rounded-full px-3 py-1 text-xs font-medium">
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-sm text-ink/50">No matched skills yet.</p>
            )}
          </div>
        </div>

        {/* Trend placeholder for Phase 3 */}
        <div className="rounded-xl border border-border bg-white p-6 md:col-span-2 lg:col-span-1">
          <h2 className="font-display text-lg text-ink mb-4">Score trend</h2>
          {history.length > 1 ? (
            <TrendChart history={history} />
          ) : (
            <p className="text-sm text-ink/50">Trend appears after multiple score updates.</p>
          )}
        </div>

        {/* This week placeholder */}
        <div className="rounded-xl border border-border bg-white p-6 md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg text-ink">This week</h2>
            <Link href="/planner" className="text-sm text-amber hover:underline">
              Full plan →
            </Link>
          </div>
          <p className="text-sm text-ink/50">Generate your 4-week plan from the Analyzer.</p>
        </div>
      </div>
    </div>
  );
}

function TrendChart({ history }) {
  const width = 280;
  const height = 80;
  const padding = 8;
  const scores = history.map((h) => h.score);
  const min = Math.min(...scores, 0);
  const max = Math.max(...scores, 100);
  const range = max - min || 1;

  const points = history.map((h, i) => {
    const x = padding + (i / (history.length - 1 || 1)) * (width - padding * 2);
    const y = height - padding - ((h.score - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-20">
      <polyline
        fill="none"
        stroke="#B45309"
        strokeWidth="2"
        strokeLinejoin="round"
        points={points.join(" ")}
      />
    </svg>
  );
}
