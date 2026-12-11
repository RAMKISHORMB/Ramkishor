"use client";

import React, { useState } from "react";
import { ArrowRight, FileText, QrCode, ShieldCheck } from "lucide-react";
import {
  patentWorkflowStages,
  signatureAchievements,
} from "@/constants/signatureAchievements";
import AchievementActionBar from "./AchievementActionBar";

export default function PatentShowcaseCard() {
  const achievement = signatureAchievements.find(
    (a) => a.id === "published-patent"
  )!;
  const [selectedStageId, setSelectedStageId] = useState(
    patentWorkflowStages[1].id
  );

  const activeStage =
    patentWorkflowStages.find((s) => s.id === selectedStageId) ??
    patentWorkflowStages[1];

  return (
    <article className="h-full rounded-3xl border border-cyan-500/25 dark:border-cyan-500/30 bg-white/95 dark:bg-navy-900/95 p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-5">
      <div className="space-y-4">
        {/* Top Metadata + QR Mark */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-600/15 border border-blue-500/30 text-blue-700 dark:text-cyan-300 font-semibold">
                {achievement.number} · Healthcare Patent
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/35 text-cyan-700 dark:text-cyan-300 font-bold">
                <ShieldCheck className="size-3.5" />
                {achievement.statusBadge}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold font-glancyr700 text-slate-900 dark:text-white tracking-tight leading-snug">
              {achievement.title}
            </h3>
          </div>

          <div
            aria-hidden="true"
            className="size-12 rounded-2xl border border-cyan-500/30 bg-[#070B14] flex items-center justify-center shrink-0 shadow-inner"
          >
            <QrCode className="size-6 text-cyan-400" />
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {achievement.summary}
        </p>

        {/* Interactive Conceptual Workflow Representation */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
            <span className="uppercase tracking-wider text-blue-700 dark:text-cyan-400 font-semibold">
              Conceptual Workflow Representation
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              Click stage to inspect
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {patentWorkflowStages.map((stage, index) => {
              const active = stage.id === selectedStageId;
              return (
                <React.Fragment key={stage.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    aria-pressed={active}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                      active
                        ? "border-cyan-500 bg-cyan-500/15 text-blue-800 dark:text-cyan-200 font-semibold"
                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900/80 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50"
                    }`}
                  >
                    {stage.step}. {stage.title}
                  </button>
                  {index < patentWorkflowStages.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3 text-slate-400 shrink-0"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900/90 p-3 space-y-1">
            <p className="text-[10px] font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              Stage {activeStage.step} · {activeStage.title}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeStage.detail}
            </p>
          </div>

          {/* Official Publication Record Reserved Slot */}
          <div className="flex items-start gap-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 px-3 py-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
            <FileText className="size-3.5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
            <span>
              Official Publication Record: Published status verified; application/publication reference numbers can be attached cleanly once cited from the official registry.
            </span>
          </div>
        </div>
      </div>

      <AchievementActionBar achievement={achievement} />
    </article>
  );
}
