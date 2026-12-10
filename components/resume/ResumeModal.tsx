"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText, Globe, X } from "lucide-react";
import { resumeCategories } from "@/constants/resumes";

interface ResumeModalContextValue {
  openResumeModal: () => void;
}

const ResumeModalContext = createContext<ResumeModalContextValue>({
  openResumeModal: () => {},
});

export function useResumeModal() {
  return useContext(ResumeModalContext);
}

export function ResumeModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <ResumeModalContext.Provider value={{ openResumeModal: () => setOpen(true) }}>
      {children}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-blue-500/30 dark:border-cyan-400/35 bg-white dark:bg-navy-900 p-6 shadow-2xl space-y-5 max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-blue-500/20 pb-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
                  Curriculum Vitae · 履歴書
                </p>
                <h2
                  id="resume-modal-title"
                  className="text-xl sm:text-2xl font-bold font-glancyr700 text-slate-900 dark:text-white mt-0.5"
                >
                  Select Engineering Resume Track
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Verified English and Japanese PDF resumes hosted on Google Drive.
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close resume selector"
                className="inline-flex items-center justify-center size-9 rounded-xl border border-slate-200 dark:border-blue-500/25 bg-slate-50 dark:bg-navy-850 text-slate-700 dark:text-slate-200 hover:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-3">
              {resumeCategories.map((category) => (
                <div
                  key={category.id}
                  className="rounded-xl border border-slate-200 dark:border-blue-500/25 bg-slate-50/90 dark:bg-navy-850/90 p-4 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <FileText className="size-4 text-blue-600 dark:text-cyan-400 shrink-0" />
                        <span>{category.roleEn}</span>
                      </h3>
                      <p className="text-xs font-mono text-blue-700 dark:text-cyan-300 mt-0.5">
                        {category.roleJa}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {category.focus}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {category.variants.map((variant) => (
                      <Link
                        key={variant.id}
                        href={variant.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-mono border border-slate-200 dark:border-cyan-400/25 bg-white dark:bg-navy-900 text-slate-800 dark:text-cyan-100 hover:border-blue-500 dark:hover:border-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Globe className="size-3.5 text-blue-600 dark:text-cyan-400" />
                          <span>{variant.actionLabel}</span>
                        </span>
                        <ArrowUpRight className="size-3.5 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </ResumeModalContext.Provider>
  );
}
