"use client";

import React from "react";

interface RobotFallbackProps {
  speaking: boolean;
  speechLevel: number;
  phase: "entering" | "speaking" | "finishing" | "exiting";
  reducedMotion: boolean;
}

export default function RobotFallback({
  speaking,
  speechLevel,
  phase,
  reducedMotion,
}: RobotFallbackProps) {
  const barHeights = [0.45, 0.78, 1.0, 0.78, 0.45].map((weight) => {
    if (reducedMotion || !speaking) return 4;
    return Math.round(4 + speechLevel * weight * 14);
  });

  const waveTransform =
    !reducedMotion && (speaking || phase === "finishing")
      ? "rotate(-18deg)"
      : "rotate(0deg)";

  return (
    <div
      aria-hidden="true"
      className="relative size-full flex items-center justify-center overflow-hidden rounded-2xl bg-slate-100/90 dark:bg-navy-950/90 border border-slate-200 dark:border-blue-500/25 p-4"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.12),transparent_65%)] dark:bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.18),transparent_65%)]" />

      <svg
        viewBox="0 0 280 240"
        className="w-full max-w-[260px] h-auto select-none relative z-10"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="rf-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="rf-accent" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse
          cx="140"
          cy="218"
          rx="58"
          ry="8"
          fill="rgba(37, 99, 235, 0.16)"
        />

        {/* Antenna */}
        <line
          x1="140"
          y1="24"
          x2="140"
          y2="42"
          stroke="#64748B"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="140" cy="21" r="5" fill="#22D3EE" />

        {/* Left arm */}
        <rect
          x="64"
          y="124"
          width="16"
          height="52"
          rx="8"
          fill="url(#rf-body)"
          stroke="#94A3B8"
          strokeWidth="1.2"
        />
        <circle cx="72" cy="128" r="7" fill="#2563EB" />

        {/* Right waving arm */}
        <g
          style={{
            transformOrigin: "208px 128px",
            transform: waveTransform,
            transition: reducedMotion ? "none" : "transform 400ms ease-in-out",
          }}
        >
          <rect
            x="200"
            y="84"
            width="16"
            height="52"
            rx="8"
            fill="url(#rf-body)"
            stroke="#94A3B8"
            strokeWidth="1.2"
          />
          <circle cx="208" cy="128" r="7" fill="#2563EB" />
          <circle cx="208" cy="82" r="7" fill="#06B6D4" />
        </g>

        {/* Torso */}
        <rect
          x="86"
          y="116"
          width="108"
          height="84"
          rx="22"
          fill="url(#rf-body)"
          stroke="#94A3B8"
          strokeWidth="1.4"
        />
        {/* Cobalt chest trim */}
        <rect
          x="104"
          y="134"
          width="72"
          height="42"
          rx="12"
          fill="#0F172A"
          stroke="url(#rf-accent)"
          strokeWidth="1.8"
        />
        <circle
          cx="140"
          cy="155"
          r="11"
          fill="rgba(6, 182, 212, 0.2)"
          stroke="#22D3EE"
          strokeWidth="2"
        />
        <circle cx="140" cy="155" r="4" fill="#22D3EE" />

        {/* Neck */}
        <rect x="128" y="102" width="24" height="16" rx="6" fill="#64748B" />

        {/* Head */}
        <rect
          x="80"
          y="40"
          width="120"
          height="68"
          rx="24"
          fill="url(#rf-body)"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
        {/* Ear pods */}
        <rect x="72" y="60" width="10" height="28" rx="5" fill="#2563EB" />
        <rect x="198" y="60" width="10" height="28" rx="5" fill="#2563EB" />

        {/* Visor */}
        <rect
          x="94"
          y="52"
          width="92"
          height="44"
          rx="14"
          fill="#070B14"
          stroke="#3B82F6"
          strokeWidth="1.5"
        />

        {/* Expressive glowing blue eyes */}
        <rect x="112" y="62" width="16" height="14" rx="7" fill="#22D3EE" />
        <rect x="152" y="62" width="16" height="14" rx="7" fill="#22D3EE" />
        <circle cx="117" cy="67" r="2.5" fill="#FFFFFF" opacity="0.85" />
        <circle cx="157" cy="67" r="2.5" fill="#FFFFFF" opacity="0.85" />

        {/* Synchronized LED mouth bars */}
        {barHeights.map((h, idx) => {
          const x = 123 + idx * 8;
          const y = 86 - h / 2;
          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width="4.5"
              height={h}
              rx="2.2"
              fill="#38BDF8"
            />
          );
        })}
      </svg>
    </div>
  );
}
