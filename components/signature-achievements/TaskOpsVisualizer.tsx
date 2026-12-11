"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Box,
  CheckCircle2,
  Database,
  Globe,
  Layers,
  Server,
} from "lucide-react";
import {
  signatureAchievements,
  taskOpsFlowModes,
  taskOpsLayers,
} from "@/constants/signatureAchievements";
import AchievementActionBar from "./AchievementActionBar";

const layerIcons: Record<string, React.ReactNode> = {
  web: <Globe className="size-4 text-sky-600 dark:text-sky-400" />,
  nginx: <Layers className="size-4 text-cyan-600 dark:text-cyan-400" />,
  backend: <Server className="size-4 text-blue-600 dark:text-blue-400" />,
  db: <Database className="size-4 text-emerald-600 dark:text-emerald-400" />,
};

export default function TaskOpsVisualizer() {
  const prefersReducedMotion = useReducedMotion();
  const achievement = signatureAchievements.find((a) => a.id === "taskops")!;

  const [modeId, setModeId] = useState(taskOpsFlowModes[0].id);
  const [selectedLayerId, setSelectedLayerId] = useState<string>("nginx");
  const [pulseStep, setPulseStep] = useState(0);

  const activeMode =
    taskOpsFlowModes.find((m) => m.id === modeId) ?? taskOpsFlowModes[0];
  const selectedLayer =
    taskOpsLayers.find((l) => l.id === selectedLayerId) ?? taskOpsLayers[1];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setPulseStep((prev) => (prev + 1) % taskOpsLayers.length);
    }, 1250);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  const activePulseLayerId = prefersReducedMotion
    ? selectedLayerId
    : taskOpsLayers[pulseStep].id;

  return (
    <article className="h-full rounded-3xl border border-slate-200 dark:border-blue-500/25 bg-white/95 dark:bg-navy-900/95 p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-5">
      <div className="space-y-4">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-600/15 border border-blue-500/30 text-blue-700 dark:text-cyan-300 font-semibold">
              {achievement.number} · {achievement.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold">
              {achievement.statusBadge}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold font-glancyr700 text-slate-900 dark:text-white tracking-tight">
            {achievement.title} — {achievement.subtitle}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {achievement.summary}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="TaskOps workflow mode">
          {taskOpsFlowModes.map((mode) => {
            const active = mode.id === modeId;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={active}
                onClick={() => setModeId(mode.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? "bg-blue-600 text-white font-semibold"
                    : "bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-500"
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        {/* 4-Layer Request Flow */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14] p-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
            <span className="uppercase tracking-wider text-blue-700 dark:text-cyan-400">
              Click Layer To Inspect
            </span>
            <span className="text-slate-500 dark:text-slate-400 truncate">
              {activeMode.endpoint}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {taskOpsLayers.map((layer) => {
              const selected = selectedLayerId === layer.id;
              const pulsed = activePulseLayerId === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayerId(layer.id)}
                  aria-pressed={selected}
                  className={`relative text-left rounded-xl p-2.5 border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    selected
                      ? "border-blue-500 bg-blue-600/12 dark:bg-blue-500/15"
                      : "border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900/80 hover:border-blue-400"
                  }`}
                >
                  {pulsed && !prefersReducedMotion && (
                    <motion.span
                      layoutId="taskops-req-pulse"
                      className="absolute top-1.5 right-1.5 size-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                    />
                  )}
                  <div className="flex items-center gap-1.5 mb-1">
                    {layerIcons[layer.id]}
                    <span className="text-[11px] font-mono font-bold text-slate-900 dark:text-white leading-tight">
                      {layer.name.split(" (")[0]}
                    </span>
                  </div>
                  <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 leading-tight">
                    {layer.role}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Layer Details + Selected Flow Steps */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900/90 p-3 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="font-bold text-slate-900 dark:text-white">
                {selectedLayer.name}
              </span>
              <span className="text-blue-700 dark:text-cyan-400">
                {selectedLayer.role}
              </span>
            </div>
            <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
              {selectedLayer.details.map((d) => (
                <li key={d} className="flex items-start gap-1.5">
                  <span className="mt-1.5 size-1 rounded-full bg-blue-500 shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 space-y-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
              {activeMode.steps.map((s) => (
                <p key={s}>{s}</p>
              ))}
            </div>
          </div>

          {/* Docker Services & Verified Metrics */}
          <div className="grid grid-cols-3 gap-2 pt-1 text-[10px] font-mono">
            {[
              { name: "service: web", desc: "React + Nginx" },
              { name: "service: backend", desc: "FastAPI + Alembic" },
              { name: "service: db", desc: "PostgreSQL Vol" },
            ].map((svc) => (
              <div
                key={svc.name}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-navy-900/70 px-2.5 py-1.5"
              >
                <Box className="size-3 text-blue-600 dark:text-cyan-400 shrink-0" />
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 dark:text-white truncate">
                    {svc.name}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 truncate">
                    {svc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Checks Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] font-mono">
          {achievement.verifiedHighlights.map((item) => (
            <div
              key={item}
              className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300"
            >
              <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <AchievementActionBar achievement={achievement} />
    </article>
  );
}
