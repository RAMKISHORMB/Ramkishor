"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sun, X } from "lucide-react";

let hasPlayedInSpaSession = false;

export default function SunIntroOverlay() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !hasPlayedInSpaSession);
  const [stage, setStage] = useState<"bright" | "cooling">("bright");

  useEffect(() => {
    if (prefersReducedMotion || !visible) return;
    hasPlayedInSpaSession = true;

    const coolTimer = window.setTimeout(() => {
      setStage("cooling");
    }, 2200);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 3650);

    return () => {
      window.clearTimeout(coolTimer);
      window.clearTimeout(hideTimer);
    };
  }, [prefersReducedMotion, visible]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sun-intro"
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === "cooling" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-4 select-none overflow-hidden ${
            stage === "cooling" ? "pointer-events-none" : ""
          }`}
          style={{
            background:
              stage === "bright"
                ? "radial-gradient(circle at 50% 34%, #FFFBEB 0%, #FEF08A 26%, #FDBA74 58%, #BAE6FD 100%)"
                : "radial-gradient(circle at 50% 34%, #E0F2FE 0%, #D5ECFC 55%, #EAF5FE 100%)",
            transition: "background 950ms ease-out",
          }}
        >
          {/* Radiant Sun Disc */}
          <motion.div
            initial={{ scale: 0.55, opacity: 0.4 }}
            animate={
              stage === "bright"
                ? { scale: [0.8, 1.18, 1.08], opacity: 1 }
                : { scale: 0.72, opacity: 0 }
            }
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >
            <div className="absolute size-64 sm:size-80 rounded-full bg-amber-300/45 blur-3xl" />
            <div className="relative size-28 sm:size-36 rounded-full bg-gradient-to-br from-yellow-200 via-amber-300 to-orange-400 shadow-[0_0_95px_28px_rgba(251,191,36,0.75)] flex items-center justify-center border-4 border-white/80">
              <Sun className="size-12 sm:size-14 text-amber-900/80" />
            </div>
          </motion.div>

          {/* Playful Dialogue Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.45 }}
            className="mt-8 rounded-2xl border border-amber-400/60 bg-white/95 px-5 py-3 text-center shadow-xl max-w-sm"
          >
            <p className="text-sm sm:text-base font-bold text-slate-900">
              {stage === "bright"
                ? "Whoa — I'm shining too bright!"
                : "Adjusting to calm sky-blue light..."}
            </p>
            <p className="text-xs font-mono text-sky-700 mt-0.5">
              {stage === "bright"
                ? "Warming up Ramkishor's horizon..."
                : "Engineering workspace ready"}
            </p>
          </motion.div>

          <button
            type="button"
            onClick={() => {
              hasPlayedInSpaSession = true;
              setVisible(false);
            }}
            aria-label="Skip sunrise transition"
            className="mt-5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono bg-white/85 hover:bg-white text-slate-700 border border-slate-300 shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <X className="size-3.5" />
            <span>Skip</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
