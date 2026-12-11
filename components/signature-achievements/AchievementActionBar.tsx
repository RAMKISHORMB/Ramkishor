"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
} from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import type { SignatureAchievementItem } from "@/types/portfolio";

interface AchievementActionBarProps {
  achievement: SignatureAchievementItem;
  extraNotes?: React.ReactNode;
}

export default function AchievementActionBar({
  achievement,
  extraNotes,
}: AchievementActionBarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border border-blue-500/30 bg-blue-600/10 hover:bg-blue-600/15 text-blue-700 dark:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <span>{expanded ? "Hide Technical Details" : "View Technical Details"}</span>
          {expanded ? (
            <ChevronUp className="size-3.5" />
          ) : (
            <ChevronDown className="size-3.5" />
          )}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {achievement.referenceUrl && (
            <Link
              href={achievement.referenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <span>{achievement.referenceLabel || "Inspect Live Record"}</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          )}

          {achievement.repoUrl && (
            <Link
              href={achievement.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-950 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <GitHubLogoIcon className="size-3.5" />
              <span>GitHub Repo</span>
              <ArrowUpRight className="size-3" />
            </Link>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl border border-slate-200 dark:border-blue-500/20 bg-slate-50/95 dark:bg-navy-950/90 p-4 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-blue-700 dark:text-cyan-400 mb-2">
                    Engineering Implementation
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {achievement.engineeringDetails.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <span className="mt-1.5 size-1.5 rounded-full bg-blue-500 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-blue-700 dark:text-cyan-400 mb-2">
                      Verified Scope &amp; Checks
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {achievement.verifiedHighlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {extraNotes}
                </div>
              </div>

              <p className="flex items-start gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <Info className="size-3.5 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                <span>{achievement.scopeNote}</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
