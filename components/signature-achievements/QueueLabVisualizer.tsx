"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Cpu,
  Database,
  Layers,
  RefreshCw,
  Server,
  ShieldAlert,
} from "lucide-react";
import {
  queueLabNodes,
  queueLabScenarios,
  signatureAchievements,
} from "@/constants/signatureAchievements";
import AchievementActionBar from "./AchievementActionBar";

const nodeIconMap: Record<string, React.ReactNode> = {
  gateway: <Server className="size-4 text-blue-600 dark:text-cyan-400" />,
  redis: <Layers className="size-4 text-cyan-600 dark:text-cyan-300" />,
  workers: <Cpu className="size-4 text-blue-600 dark:text-blue-400" />,
  postgres: <Database className="size-4 text-emerald-600 dark:text-emerald-400" />,
  dlq: <ShieldAlert className="size-4 text-amber-600 dark:text-amber-400" />,
};

export default function QueueLabVisualizer() {
  const prefersReducedMotion = useReducedMotion();
  const achievement = signatureAchievements.find((a) => a.id === "queuelab")!;

  const [scenarioId, setScenarioId] = useState(queueLabScenarios[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState<string>("redis");
  const [stepCursor, setStepCursor] = useState(0);

  const activeScenario =
    queueLabScenarios.find((s) => s.id === scenarioId) ?? queueLabScenarios[0];
  const selectedNode =
    queueLabNodes.find((n) => n.id === selectedNodeId) ?? queueLabNodes[1];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setStepCursor((prev) => (prev + 1) % activeScenario.packetPath.length);
    }, 1350);
    return () => window.clearInterval(id);
  }, [activeScenario, prefersReducedMotion]);

  const currentPacketNodeId = prefersReducedMotion
    ? activeScenario.activeNodeIds[0]
    : activeScenario.packetPath[stepCursor % activeScenario.packetPath.length];

  const mainPipelineNodes = queueLabNodes.filter((n) => n.id !== "dlq");
  const dlqNode = queueLabNodes.find((n) => n.id === "dlq")!;

  return (
    <article className="rounded-3xl border border-blue-500/25 dark:border-blue-500/30 bg-white/95 dark:bg-navy-900/95 p-5 sm:p-7 shadow-[0_20px_60px_-24px_rgba(37,99,235,0.28)] space-y-6">
      {/* Top Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white font-semibold tracking-wider">
              {achievement.number} · FEATURED SYSTEM
            </span>
            <span className="px-2.5 py-0.5 rounded-full border border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 font-semibold">
              {achievement.statusBadge}
            </span>
            <span className="px-2.5 py-0.5 rounded-full border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300">
              Interactive Architecture Demonstration
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white tracking-tight">
            {achievement.title} — {achievement.subtitle}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {achievement.summary}
          </p>
        </div>

        <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2 shrink-0">
          <div className="px-3 py-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-semibold">
            15 Backend Tests · 3 CI Jobs Passed
          </div>
          <div className="flex flex-wrap gap-1.5">
            {achievement.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-950 text-[11px] font-mono text-slate-600 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scenario Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-slate-50/90 dark:bg-navy-950/90 p-3">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-300">
          <Activity className="size-4 text-blue-600 dark:text-cyan-400" />
          <span className="font-semibold">Lifecycle Scenario:</span>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="QueueLab simulation scenario">
          {queueLabScenarios.map((scenario) => {
            const active = scenario.id === scenarioId;
            return (
              <button
                key={scenario.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setScenarioId(scenario.id);
                  setStepCursor(0);
                }}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? "bg-blue-600 text-white font-semibold shadow-sm"
                    : "bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-500"
                }`}
              >
                {scenario.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Architecture Diagram + Node Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Interactive Architecture Canvas */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-blue-500/20 bg-slate-50 dark:bg-[#070B14] p-4 sm:p-5 flex flex-col justify-between gap-5 overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-blue-700 dark:text-cyan-400">
              Click Any Component To Inspect
            </span>
            <span className="px-2 py-0.5 rounded-md bg-blue-600/15 border border-blue-500/30 text-[10px] font-mono font-semibold text-blue-700 dark:text-cyan-300">
              {activeScenario.badge}
            </span>
          </div>

          {/* Primary 4-Node Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-stretch">
            {mainPipelineNodes.map((node, index) => {
              const isSelected = selectedNodeId === node.id;
              const isPacketHere = currentPacketNodeId === node.id;
              const inPath = activeScenario.activeNodeIds.includes(node.id);
              return (
                <div key={node.id} className="relative flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={isSelected}
                    className={`relative w-full text-left rounded-xl p-3 border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isSelected
                        ? "border-blue-500 bg-blue-600/12 dark:bg-blue-500/15 shadow-[0_0_24px_-8px_rgba(59,130,246,0.65)]"
                        : inPath
                        ? "border-cyan-500/40 bg-white dark:bg-navy-900/90 hover:border-blue-400"
                        : "border-slate-200 dark:border-slate-800 bg-white/75 dark:bg-navy-900/60 opacity-75 hover:opacity-100"
                    }`}
                  >
                    {isPacketHere && !prefersReducedMotion && (
                      <motion.span
                        layoutId="queuelab-active-packet"
                        className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-cyan-500 text-[#070B14] text-[9px] font-mono font-bold shadow"
                        transition={{ type: "spring", stiffness: 280, damping: 24 }}
                      >
                        JOB
                      </motion.span>
                    )}

                    <div className="flex items-center gap-2 mb-1.5">
                      {nodeIconMap[node.id]}
                      <span className="text-[11px] font-mono font-bold text-slate-900 dark:text-white leading-tight">
                        {node.name}
                      </span>
                    </div>
                    <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 leading-snug">
                      {node.role}
                    </p>
                  </button>

                  {index < mainPipelineNodes.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden sm:block size-3.5 text-blue-500/70 shrink-0"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Dead-Letter Queue Branch + Live Scenario Trace */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch pt-1">
            <button
              type="button"
              onClick={() => setSelectedNodeId(dlqNode.id)}
              aria-pressed={selectedNodeId === dlqNode.id}
              className={`sm:col-span-5 text-left rounded-xl p-3 border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                selectedNodeId === dlqNode.id || currentPacketNodeId === "dlq"
                  ? "border-amber-500/70 bg-amber-500/12 shadow-[0_0_24px_-10px_rgba(245,158,11,0.5)]"
                  : "border-slate-200 dark:border-amber-500/25 bg-white dark:bg-navy-900/70 hover:border-amber-500/50"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  {nodeIconMap.dlq}
                  <span className="text-[11px] font-mono font-bold text-slate-900 dark:text-white">
                    {dlqNode.name}
                  </span>
                </div>
                {currentPacketNodeId === "dlq" && (
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 font-bold">
                    ISOLATED
                  </span>
                )}
              </div>
              <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                Exhausted retries · Requeue-safe inspection
              </p>
            </button>

            <div className="sm:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#0B1120] p-3 text-[11px] font-mono text-cyan-200 space-y-1">
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                <span>EXECUTION TRACE ({activeScenario.label})</span>
                <RefreshCw
                  className={`size-3 text-cyan-400 ${
                    prefersReducedMotion ? "" : "animate-spin"
                  }`}
                  style={{ animationDuration: "5s" }}
                />
              </div>
              {activeScenario.statusLines.map((line) => (
                <p key={line} className="truncate">
                  &gt; {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Component Inspector Panel */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-navy-950/90 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {nodeIconMap[selectedNode.id]}
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-blue-700 dark:text-cyan-400">
                    Component Inspector
                  </p>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {selectedNode.name}
                  </h4>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md border border-blue-500/25 bg-blue-600/10 text-blue-700 dark:text-cyan-300">
                {selectedNode.role}
              </span>
            </div>

            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
              {selectedNode.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 rounded-full bg-cyan-500 shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-blue-500/20 bg-white dark:bg-navy-900/80 p-3 space-y-1">
            <p className="text-[10px] font-mono uppercase tracking-wider text-blue-700 dark:text-cyan-400">
              Scenario Behavior
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeScenario.description}
            </p>
          </div>
        </div>
      </div>

      <AchievementActionBar achievement={achievement} />
    </article>
  );
}
