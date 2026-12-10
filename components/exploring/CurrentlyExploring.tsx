"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Compass, Cpu } from "lucide-react";
import { currentlyExploringTopics } from "@/constants";

export default function CurrentlyExploring() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="exploring"
      aria-labelledby="exploring-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full py-8 sm:py-12 scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1.5 max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-semibold">
              <Compass className="size-3.5" />
              <span>Advanced Robotics &amp; Systems R&amp;D</span>
            </p>
            <h2
              id="exploring-heading"
              className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white"
            >
              Currently Exploring
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Pushing beyond foundational prototypes into distributed ROS 2
              autonomy, sensor fusion, edge-quantized perception, and physical
              AI digital twins.
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 text-[11px] font-mono text-cyan-700 dark:text-cyan-300 shrink-0 w-max">
            <Cpu className="size-3.5" />
            <span>Frontier Systems Track</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 mt-6">
          {currentlyExploringTopics.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#070B14]/90 p-4 space-y-1.5 hover:border-blue-500/60 dark:hover:border-cyan-400/50 transition-colors"
            >
              <span className="text-[10px] font-mono text-blue-600 dark:text-cyan-400 font-semibold">
                0{idx + 1}
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
