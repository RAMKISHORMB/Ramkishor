"use client";

import React from "react";

export default function UniverseBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Editorial base surface */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-[#F2F7FC] to-slate-100 dark:from-[#070B14] dark:via-[#0B1120] dark:to-[#070B14]" />

      {/* Restrained atmospheric electric-blue and cyan depth radials */}
      <div className="absolute -top-32 left-1/4 w-[760px] h-[340px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.16),transparent_70%)] blur-2xl" />
      <div className="absolute bottom-0 right-1/6 w-[640px] h-[280px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.06),transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.12),transparent_72%)] blur-2xl" />

      {/* Subtle architectural coordinate grid */}
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(59, 130, 246, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse_at_top, rgba(0,0,0,0.85) 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse_at_top, rgba(0,0,0,0.85) 20%, transparent 80%)",
        }}
      />
    </div>
  );
}
