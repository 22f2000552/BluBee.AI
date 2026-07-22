"use client";

import { useEffect, useRef, useState } from "react";

function hexPoints(cx, cy, r) {
  const points = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  return points;
}

function pointsToPath(points) {
  return points.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ") + " Z";
}

export default function ScoreRing({ score = 0, size = 160 }) {
  const [displayScore, setDisplayScore] = useState(0);
  const prevScore = useRef(0);

  useEffect(() => {
    const from = prevScore.current;
    const to = Math.round(score);
    const duration = 800;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(from + (to - from) * eased));
      if (progress < 1) requestAnimationFrame(tick);
      else prevScore.current = to;
    }

    requestAnimationFrame(tick);
  }, [score]);

  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.38;
  const hexPath = pointsToPath(hexPoints(cx, cy, r));
  const circumference = r * 6;
  const filled = (displayScore / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <path d={hexPath} fill="#FFFBEB" stroke="#E7E5E4" strokeWidth="2" />
        <path
          d={hexPath}
          fill="none"
          stroke="#B45309"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circumference}`}
          style={{ transition: "stroke-dasharray 0.3s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl text-ink leading-none">{displayScore}</span>
        <span className="text-xs text-ink/50 mt-1 uppercase tracking-wide">Readiness</span>
      </div>
    </div>
  );
}
