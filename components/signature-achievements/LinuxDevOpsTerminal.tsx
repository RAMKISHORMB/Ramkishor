"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Cloud, FolderKanban, Terminal } from "lucide-react";
import {
  linuxLabCommands,
  linuxLabModules,
  signatureAchievements,
} from "@/constants/signatureAchievements";
import AchievementActionBar from "./AchievementActionBar";

export default function LinuxDevOpsTerminal() {
  const prefersReducedMotion = useReducedMotion();
  const achievement = signatureAchievements.find(
    (a) => a.id === "linux-devops-lab"
  )!;

  const [cmdId, setCmdId] = useState(linuxLabCommands[0].id);
  const [visibleLines, setVisibleLines] = useState(
    linuxLabCommands[0].outputLines.length
  );

  const activeCmd =
    linuxLabCommands.find((c) => c.id === cmdId) ?? linuxLabCommands[0];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= activeCmd.outputLines.length) {
          window.clearInterval(id);
          return prev;
        }
        return prev + 1;
      });
    }, 180);
    return () => window.clearInterval(id);
  }, [activeCmd, prefersReducedMotion]);

  const displayedLines = prefersReducedMotion
    ? activeCmd.outputLines.length
    : visibleLines;

  return (
    <article className="h-full rounded-3xl border border-slate-200 dark:border-blue-500/25 bg-white/95 dark:bg-navy-900/95 p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-5">
      <div className="space-y-4">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-600/15 border border-blue-500/30 text-blue-700 dark:text-cyan-300 font-semibold">
              {achievement.number} · {achievement.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 font-semibold">
              {achievement.statusBadge}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold font-glancyr700 text-slate-900 dark:text-white tracking-tight">
            {achievement.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {achievement.summary}
          </p>
        </div>

        {/* Simulated Terminal Block */}
        <div className="rounded-2xl border border-slate-700/80 dark:border-blue-500/25 bg-[#070B14] text-slate-100 overflow-hidden shadow-inner">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 border-b border-slate-800 bg-[#0B1120]">
            <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-300">
              <Terminal className="size-3.5 text-blue-400" />
              <span>mastery-lab@ubuntu-wsl2:~</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-[9px] font-mono text-amber-300 tracking-wider uppercase">
              Simulated Terminal Demonstration
            </span>
          </div>

          {/* Script Selector Pills */}
          <div
            className="flex flex-wrap gap-1.5 px-3.5 py-2 border-b border-slate-800/80 bg-[#080E1B]"
            role="group"
            aria-label="Simulated Linux script commands"
          >
            {linuxLabCommands.map((cmd) => {
              const active = cmd.id === cmdId;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCmdId(cmd.id);
                    setVisibleLines(1);
                  }}
                  className={`px-2 py-1 rounded-md text-[10px] font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    active
                      ? "bg-blue-600 text-white font-semibold"
                      : "bg-slate-900 border border-slate-800 text-slate-300 hover:border-blue-500/60"
                  }`}
                >
                  {cmd.category}
                </button>
              );
            })}
          </div>

          {/* Command & Animated Output */}
          <div className="p-3.5 font-mono text-[11px] space-y-2 min-h-[156px]">
            <p className="text-cyan-300 break-all">
              <span className="text-emerald-400">$</span> {activeCmd.command}
            </p>
            <div className="space-y-1 text-slate-300 leading-relaxed">
              {activeCmd.outputLines
                .slice(0, displayedLines)
                .map((line, idx) => (
                  <motion.p
                    key={`${activeCmd.id}-${idx}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.14 }}
                    className="whitespace-pre-wrap break-words"
                  >
                    {line}
                  </motion.p>
                ))}
            </div>
          </div>
        </div>

        {/* 18 Modules Compact Matrix + EC2 Prep Clarification */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700 dark:text-cyan-400">
              <FolderKanban className="size-3.5" />
              18 Practice Modules (6 Tracks)
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
              <Cloud className="size-3 text-blue-500" />
              EC2 Deployment Prep Only
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {linuxLabModules.map((mod) => (
              <div
                key={mod.code}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-navy-950/90 p-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono mb-0.5">
                  <span className="font-bold text-blue-700 dark:text-cyan-400">
                    {mod.code}
                  </span>
                  <CheckCircle2 className="size-3 text-emerald-600 dark:text-emerald-400" />
                </div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                  {mod.title}
                </p>
                <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                  {mod.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AchievementActionBar achievement={achievement} />
    </article>
  );
}
