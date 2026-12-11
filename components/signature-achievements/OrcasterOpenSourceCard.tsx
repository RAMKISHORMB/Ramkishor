"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  GitMerge,
  GitPullRequest,
  ShieldCheck,
} from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import {
  orcasterTimelineSteps,
  signatureAchievements,
} from "@/constants/signatureAchievements";
import AchievementActionBar from "./AchievementActionBar";

export default function OrcasterOpenSourceCard() {
  const prefersReducedMotion = useReducedMotion();
  const achievement = signatureAchievements.find(
    (a) => a.id === "orcaster-pr-116"
  )!;
  const [activeStep, setActiveStep] = useState<number>(7);

  const selectedMilestone =
    orcasterTimelineSteps.find((s) => s.step === activeStep) ??
    orcasterTimelineSteps[orcasterTimelineSteps.length - 1];

  return (
    <article
      id="open-source"
      className="scroll-mt-24 rounded-3xl border border-emerald-500/30 dark:border-emerald-500/35 bg-white/95 dark:bg-navy-900/95 p-5 sm:p-7 shadow-[0_20px_50px_-28px_rgba(16,185,129,0.28)] space-y-6"
    >
      {/* Top Spotlight Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-600/15 border border-blue-500/30 text-blue-700 dark:text-cyan-300 font-semibold">
              {achievement.number} · {achievement.category}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-600/15 border border-purple-500/35 text-purple-700 dark:text-purple-300 font-semibold">
              <GitMerge className="size-3.5" />
              {achievement.statusBadge}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 font-semibold">
              <ShieldCheck className="size-3.5" />
              16 Checks Passed
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white tracking-tight">
            {achievement.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {achievement.summary}
          </p>
        </div>

        {/* Real PR Preview Metadata Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#070B14] p-4 space-y-2.5 lg:w-[360px] shrink-0">
          <div className="flex items-center justify-between gap-2 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <GitHubLogoIcon className="size-4" />
              AInvirion/orcaster
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-bold">
              <GitMerge className="size-3" />
              Merged #116
            </span>
          </div>

          <p className="text-xs font-mono text-blue-700 dark:text-cyan-300 leading-snug">
            fix(auth): handle infinite invitation expiry timestamps
          </p>

          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 space-y-1">
            <p>Target: AInvirion/orcaster:main · Issue #48</p>
            <p>Merged: December 11, 2026 (IST)</p>
            <p>Changelog: Maintainer integrated into Unreleased</p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {["server", "client", "CodeQL", "CLA", "wheels", "Podman"].map(
              (chk) => (
                <span
                  key={chk}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-emerald-500/25 bg-emerald-500/10 text-[10px] font-mono text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="size-2.5" />
                  {chk}
                </span>
              )
            )}
          </div>

          <Link
            href="https://github.com/AInvirion/orcaster/pull/116"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-blue-700 dark:text-cyan-400 hover:underline pt-1"
          >
            <GitPullRequest className="size-3.5" />
            <span>Open Pull Request #116 on GitHub</span>
            <ArrowUpRight className="size-3" />
          </Link>
        </div>
      </div>

      {/* Interactive 7-Stage Engineering Contribution Timeline */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-navy-950/90 p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
          <span className="uppercase tracking-[0.14em] text-blue-700 dark:text-cyan-400 font-semibold">
            Interactive Open-Source Lifecycle (7 Verified Stages)
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            Select any milestone step to inspect
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {orcasterTimelineSteps.map((item) => {
            const active = item.step === activeStep;
            return (
              <motion.button
                key={item.step}
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => setActiveStep(item.step)}
                aria-pressed={active}
                className={`text-left rounded-xl p-2.5 border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? "border-blue-500 bg-blue-600/12 dark:bg-blue-500/20 shadow-sm"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900/80 hover:border-blue-400"
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono mb-1">
                  <span className="font-bold text-blue-700 dark:text-cyan-400">
                    0{item.step}
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    {item.status}
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-slate-900 dark:text-white leading-tight">
                  {item.title}
                </p>
              </motion.button>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-blue-500/20 bg-white dark:bg-navy-900/90 p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="space-y-0.5">
            <p className="text-[10px] font-mono uppercase tracking-wider text-blue-700 dark:text-cyan-400">
              Stage 0{selectedMilestone.step} · {selectedMilestone.status}
            </p>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {selectedMilestone.title}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedMilestone.detail}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-300 shrink-0 self-start sm:self-center">
            <CheckCircle2 className="size-3.5" />
            Verified Upstream
          </span>
        </div>
      </div>

      <AchievementActionBar achievement={achievement} />
    </article>
  );
}
