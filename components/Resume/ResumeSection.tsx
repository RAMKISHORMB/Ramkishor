"use client";

import React, { useEffect, useState } from "react";
import {
  Bot,
  BrainCircuit,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileText,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import type {
  ResumeCategoryWithStatus,
  ResumeVariantWithStatus,
} from "@/types/portfolio";

const roleIcons: Record<ResumeCategoryWithStatus["id"], React.ReactNode> = {
  robotics: <Bot className="size-5 text-blue-700 dark:text-cyan-400" />,
  aiml: <BrainCircuit className="size-5 text-blue-700 dark:text-blue-400" />,
  embedded: <Cpu className="size-5 text-sky-700 dark:text-cyan-300" />,
};

interface ResumeSectionProps {
  categories: ResumeCategoryWithStatus[];
}

export default function ResumeSection({ categories }: ResumeSectionProps) {
  const [previewTarget, setPreviewTarget] = useState<{
    roleEn: string;
    roleJa: string;
    variant: ResumeVariantWithStatus;
  } | null>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!previewTarget) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewTarget(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewTarget]);

  return (
    <section
      id="resumes"
      aria-labelledby="resumes-heading"
      className="w-full scroll-mt-24"
    >
      <div className="rounded-2xl border border-slate-200 dark:border-blue-500/20 bg-white/90 dark:bg-navy-900/90 backdrop-blur-md p-5 sm:p-6 shadow-sm dark:shadow-[0_0_40px_-20px_rgba(6,182,212,0.2)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-slate-200/80 dark:border-blue-500/20">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              Curriculum Vitae / 履歴書・職務経歴書
            </p>
            <h2
              id="resumes-heading"
              className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white mt-1"
            >
              Resume &amp; Professional Profile
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-600 dark:text-slate-300 max-w-md">
            My engineering background and technical experience.
          </p>
        </div>

        <div className="mt-4 rounded-xl border border-blue-500/25 dark:border-cyan-400/25 bg-blue-500/5 dark:bg-navy-850/90 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
          <p className="text-slate-700 dark:text-slate-200">
            Currently available CV variants reflect Robotics, AI/ML, and Embedded Systems tracks (English &amp; Japanese). A dedicated Full-Stack / Software Engineering CV will be added separately.
          </p>
          <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25 shrink-0 w-max">
            Full-Stack CV · To Be Added
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
          {categories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl border border-slate-200 dark:border-blue-500/25 bg-slate-50/80 dark:bg-navy-850/90 p-4 flex flex-col justify-between gap-4 hover:border-blue-500/50 dark:hover:border-cyan-400/50 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="size-10 rounded-xl bg-blue-50 dark:bg-navy-950 border border-blue-200 dark:border-blue-500/25 flex items-center justify-center shrink-0">
                    {roleIcons[category.id]}
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-cyan-300 border border-blue-500/20 dark:border-cyan-400/25">
                    EN / 日本語
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {category.roleEn}
                  </h3>
                  <p className="text-xs font-mono text-blue-600 dark:text-cyan-400">
                    {category.roleJa}
                  </p>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {category.focus}
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-200/80 dark:border-blue-500/15">
                {category.variants.map((variant) => (
                  <div
                    key={variant.id}
                    className="rounded-xl border border-slate-200 dark:border-blue-500/20 bg-white dark:bg-navy-900/90 p-3 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {variant.languageLabel}
                        </p>
                        <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {variant.languageLabelJa}
                        </p>
                      </div>
                      {!variant.available && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25 whitespace-nowrap">
                          Coming Soon / 準備中
                        </span>
                      )}
                    </div>

                    {variant.available ? (
                      variant.externalUrl ? (
                        <div className="pt-1">
                          <a
                            href={variant.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-blue-600 hover:bg-blue-500 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
                          >
                            <ExternalLink className="size-3.5" />
                            <span>{variant.actionLabel ?? "View Resume"}</span>
                          </a>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewTarget({
                                roleEn: category.roleEn,
                                roleJa: category.roleJa,
                                variant,
                              })
                            }
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-cyan-400/30 text-slate-700 dark:text-cyan-200 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
                          >
                            <Eye className="size-3.5" />
                            <span>Preview</span>
                          </button>
                          <a
                            href={variant.filePath}
                            download={variant.fileName}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-blue-600 hover:bg-blue-500 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
                          >
                            <Download className="size-3.5" />
                            <span>Download</span>
                          </a>
                        </div>
                      )
                    ) : (
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <FileText className="size-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
                        <span className="truncate">{variant.fileName}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {previewTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewTarget.roleEn} ${previewTarget.variant.languageLabel} Preview`}
          className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-navy-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewTarget(null)}
        >
          <div
            className="w-full max-w-4xl h-[85vh] rounded-2xl border border-cyan-400/30 bg-white dark:bg-navy-900 flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-blue-500/20">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {previewTarget.roleEn} — {previewTarget.variant.languageLabel}
                </p>
                <p className="text-xs font-mono text-blue-600 dark:text-cyan-400">
                  {previewTarget.roleJa} · {previewTarget.variant.languageLabelJa}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewTarget.variant.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-blue-500/30 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800"
                >
                  <ExternalLink className="size-3.5" />
                  <span>Open Tab</span>
                </a>
                <a
                  href={previewTarget.variant.filePath}
                  download={previewTarget.variant.fileName}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-blue-600 hover:bg-blue-500 text-white"
                >
                  <Download className="size-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setPreviewTarget(null)}
                  aria-label="Close resume preview"
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
            <iframe
              src={previewTarget.variant.filePath}
              title={`${previewTarget.roleEn} ${previewTarget.variant.languageLabel}`}
              className="w-full flex-1 bg-slate-100 dark:bg-navy-950"
            />
          </div>
        </div>
      )}
    </section>
  );
}
