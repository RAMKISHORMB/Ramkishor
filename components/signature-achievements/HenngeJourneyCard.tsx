"use client";

import React from "react";
import { Calendar, CheckCircle2, Clock3, Compass } from "lucide-react";
import {
  henngeMilestones,
  signatureAchievements,
} from "@/constants/signatureAchievements";
import AchievementActionBar from "./AchievementActionBar";

export default function HenngeJourneyCard() {
  const achievement = signatureAchievements.find(
    (a) => a.id === "hennge-gip"
  )!;

  return (
    <article className="h-full rounded-3xl border border-slate-200 dark:border-blue-500/25 bg-white/95 dark:bg-navy-900/95 p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-5 overflow-hidden">
      <div className="space-y-4">
        {/* Subtle Tokyo Skyline Accent Banner */}
        <div className="relative rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#070B14] via-[#0B1528] to-[#112442] p-4 text-white overflow-hidden">
          <div className="relative z-10 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/25 border border-cyan-400/35 text-cyan-200 font-semibold">
                {achievement.number} · TOKYO, JAPAN PATHWAY
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 font-bold">
                <Clock3 className="size-3" />
                {achievement.statusBadge}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold font-glancyr700 tracking-tight">
              {achievement.title}
            </h3>

            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-cyan-200/90">
              <span className="inline-flex items-center gap-1">
                <Compass className="size-3.5 text-cyan-400" />
                Full-Stack Engineering Track
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="size-3.5 text-cyan-400" />
                Batch 2 · June 1 – July 16, 2027
              </span>
            </div>
          </div>

          {/* Minimal Subtle Tokyo Skyline Silhouette */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 56"
            className="w-full h-11 mt-2 text-cyan-400/25"
            fill="none"
          >
            <path
              d="M0 54 H38 V34 H56 V54 H72 V24 H94 V54 H108 V38 H128 V54 H150 V16 L154 6 L158 16 V54 H184 V28 H206 V54 H222 V20 H248 V54 H268 V36 H292 V54 H314 V18 L317 4 L320 18 V54 H348 V30 H374 V54 H420"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <circle cx="317" cy="14" r="3" fill="#38BDF8" fillOpacity="0.45" />
          </svg>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {achievement.summary}
        </p>

        {/* 6-Stage Milestone Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {henngeMilestones.map((item) => {
            const isPending = item.status === "Awaiting Review";
            return (
              <div
                key={item.step}
                className={`rounded-xl border p-2.5 transition-colors ${
                  isPending
                    ? "border-amber-500/40 bg-amber-500/10"
                    : "border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-navy-950/90"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono mb-0.5">
                  <span className="font-bold text-blue-700 dark:text-cyan-400">
                    STAGE 0{item.step}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isPending
                        ? "text-amber-700 dark:text-amber-300"
                        : "text-emerald-600 dark:text-emerald-400"
                    }`}
                  >
                    {isPending ? (
                      <Clock3 className="size-3" />
                    ) : (
                      <CheckCircle2 className="size-3" />
                    )}
                    {item.status}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                  {item.title}
                </p>
                <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-snug mt-0.5">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <AchievementActionBar achievement={achievement} />
    </article>
  );
}
