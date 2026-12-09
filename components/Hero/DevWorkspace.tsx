"use client";

import React, { useRef, useState } from "react";
import {
  Braces,
  Database,
  Layers,
  Terminal as TerminalIcon,
} from "lucide-react";

type WorkspaceTab = "api" | "architecture" | "terminal";

interface TerminalEntry {
  command: string;
  output: string[];
}

const QUICK_COMMANDS = ["help", "about", "skills", "projects", "contact"] as const;

const COMMAND_RESPONSES: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  about     — degree, CGPA & engineering focus",
    "  skills    — full-stack, backend, DB & cloud stack",
    "  projects  — CLAVE, ForgeSight, TRACE, FraudGuard, BioChemX",
    "  contact   — email, GitHub & LinkedIn",
    "  clear     — reset terminal output",
  ],
  about: [
    "RAMKISHOR M B · Full-Stack Developer & Software Engineer",
    "B.Tech CSE (Medical Engineering) · SRMIST Tiruchirappalli (2024–2028)",
    "CGPA 9.54/10 · Department Topper (4 consecutive semesters)",
  ],
  skills: [
    "Frontend : React, Next.js, TypeScript, Tailwind CSS",
    "Backend  : Python, FastAPI, REST APIs, WebSockets, SQLAlchemy",
    "Data     : PostgreSQL, SQLite, MySQL, SQL",
    "Cloud    : AWS (GenAI 2026), Vercel, Docker, Git, Linux",
  ],
  projects: [
    "01 CLAVE         — Medical-waste API + React/Flutter + A* sim",
    "02 ForgeSight    — YOLOv8/ONNX + FastAPI QC + React console",
    "03 RHYTHM TRACE  — 250 Hz WebSocket ECG + LightGBM + SQLite",
    "04 FraudGuard    — FastAPI + TF-IDF + Naive Bayes + rules",
    "05 BioChemX      — SQLAlchemy + PostgreSQL + RBAC + React UI",
  ],
  contact: [
    "Email    : mbramkishor@gmail.com",
    "GitHub   : github.com/RAMKISHORMB",
    "LinkedIn : linkedin.com/in/ramkishor-m-b-8832a8348",
  ],
};

export default function DevWorkspace() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("api");
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      command: "whoami",
      output: [
        "ramkishor@fullstack:~/portfolio$ Full-Stack Developer & Software Engineer",
        "Type 'help' or click a command below to inspect the stack.",
      ],
    },
  ]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setInputVal("");
      return;
    }

    const lines = COMMAND_RESPONSES[cmd] ?? [
      `Command not found: '${cmd}'. Try 'help', 'about', 'skills', 'projects', or 'contact'.`,
    ];

    setHistory((prev) => [...prev.slice(-4), { command: cmd, output: lines }]);
    setInputVal("");
  };

  return (
    <div className="flex flex-col h-full justify-between gap-3">
      {/* Window Header & Tab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-blue-500/20">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-rose-400/85" />
            <span className="size-2.5 rounded-full bg-amber-400/85" />
            <span className="size-2.5 rounded-full bg-emerald-400/85" />
          </div>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            ~/ramkishor-stack
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Developer workspace views"
          className="flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-navy-950 p-1 border border-slate-200/90 dark:border-blue-500/20"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "api"}
            onClick={() => setActiveTab("api")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 ${
              activeTab === "api"
                ? "bg-white dark:bg-navy-850 text-blue-700 dark:text-cyan-300 shadow-sm font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <Braces className="size-3" />
            <span>api.py</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "architecture"}
            onClick={() => setActiveTab("architecture")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 ${
              activeTab === "architecture"
                ? "bg-white dark:bg-navy-850 text-blue-700 dark:text-cyan-300 shadow-sm font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <Layers className="size-3" />
            <span>architecture</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "terminal"}
            onClick={() => setActiveTab("terminal")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 ${
              activeTab === "terminal"
                ? "bg-white dark:bg-navy-850 text-blue-700 dark:text-cyan-300 shadow-sm font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <TerminalIcon className="size-3" />
            <span>terminal</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Workspace Pane */}
      <div className="flex-1 min-h-[260px] rounded-xl border border-slate-200 dark:border-blue-500/20 bg-slate-950 text-slate-100 p-4 font-mono text-xs flex flex-col justify-between gap-3 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.16),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(6,182,212,0.12),transparent_60%)]" />

        {activeTab === "api" && (
          <div className="relative z-10 flex flex-col justify-between gap-3 h-full">
            <div className="space-y-1.5 leading-relaxed text-[11px] sm:text-xs overflow-x-auto no-scrollbar">
              <p className="text-slate-400"># FastAPI Service + SQLAlchemy Persistence</p>
              <p>
                <span className="text-cyan-400">@router.post</span>
                <span className="text-slate-300">(</span>
                <span className="text-emerald-300">&quot;/api/v1/records&quot;</span>
                <span className="text-slate-300">, response_model=RecordOut)</span>
              </p>
              <p>
                <span className="text-blue-400">async def</span>{" "}
                <span className="text-sky-200">create_record</span>
                <span className="text-slate-300">(payload: RecordIn, db: Session):</span>
              </p>
              <p className="pl-4">
                <span className="text-slate-300">validated = policy_engine.</span>
                <span className="text-cyan-300">evaluate</span>
                <span className="text-slate-300">(payload)</span>
              </p>
              <p className="pl-4">
                <span className="text-slate-300">saved = repository.</span>
                <span className="text-cyan-300">save_with_audit</span>
                <span className="text-slate-300">(db, validated)</span>
              </p>
              <p className="pl-4">
                <span className="text-blue-400">return</span>{" "}
                <span className="text-slate-300">RecordOut.from_orm(saved)</span>
              </p>
            </div>

            <div className="rounded-lg border border-blue-500/25 bg-navy-900/95 p-3 space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-cyan-300">POST /api/v1/records</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  200 OK · JSON
                </span>
              </div>
              <pre className="text-[11px] text-slate-300 leading-relaxed whitespace-pre-wrap break-words">
{`{
  "status": "persisted",
  "database": "postgresql",
  "client": "react-typescript"
}`}
              </pre>
            </div>
          </div>
        )}

        {activeTab === "architecture" && (
          <div className="relative z-10 flex flex-col justify-between gap-3 h-full">
            <div className="space-y-2">
              <p className="text-[11px] text-cyan-300 uppercase tracking-wider">
                Full-Stack Request & Data Flow
              </p>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-lg border border-blue-500/30 bg-navy-900/90 p-2.5">
                  <p className="text-cyan-300 font-semibold">Frontend UI</p>
                  <p className="text-slate-300 mt-0.5">
                    React · Next.js · TypeScript
                  </p>
                </div>
                <div className="rounded-lg border border-blue-500/30 bg-navy-900/90 p-2.5">
                  <p className="text-blue-300 font-semibold">Backend API</p>
                  <p className="text-slate-300 mt-0.5">
                    FastAPI · REST · WebSockets
                  </p>
                </div>
                <div className="rounded-lg border border-blue-500/30 bg-navy-900/90 p-2.5">
                  <p className="text-emerald-300 font-semibold inline-flex items-center gap-1">
                    <Database className="size-3" />
                    Data Layer
                  </p>
                  <p className="text-slate-300 mt-0.5">
                    PostgreSQL · SQLite · SQLAlchemy
                  </p>
                </div>
                <div className="rounded-lg border border-blue-500/30 bg-navy-900/90 p-2.5">
                  <p className="text-sky-300 font-semibold">Applied AI & Cloud</p>
                  <p className="text-slate-300 mt-0.5">
                    ONNX · LightGBM · Docker · Vercel
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-blue-500/20 bg-navy-900/80 px-3 py-2 text-[11px] text-slate-300 flex items-center justify-between gap-2">
              <span>Tables: patients · records · audit_logs</span>
              <span className="text-cyan-300 shrink-0">Schema Typed</span>
            </div>
          </div>
        )}

        {activeTab === "terminal" && (
          <div className="relative z-10 flex flex-col justify-between gap-2.5 h-full">
            <div className="space-y-2 max-h-[170px] overflow-y-auto pr-1 text-[11px]">
              {history.map((entry, idx) => (
                <div key={idx} className="space-y-0.5">
                  <p className="text-cyan-300">
                    <span className="text-emerald-400">$</span> {entry.command}
                  </p>
                  {entry.output.map((line, lineIdx) => (
                    <p key={lineIdx} className="text-slate-300 pl-3 leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap gap-1">
                {QUICK_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="px-2 py-0.5 rounded bg-navy-900 hover:bg-blue-600/30 text-[10px] text-cyan-200 border border-blue-500/25 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(inputVal);
                }}
                className="flex items-center gap-2 rounded-lg border border-blue-500/25 bg-navy-900 px-2.5 py-1.5"
              >
                <span className="text-emerald-400" aria-hidden="true">
                  $
                </span>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  aria-label="Developer terminal command input"
                  placeholder="Type help, skills, projects..."
                  className="w-full bg-transparent text-[11px] text-slate-100 placeholder:text-slate-500 focus:outline-none"
                />
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Workspace Status Bar */}
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
        <span>Frontend · Backend · Databases · Cloud</span>
        <span className="text-blue-600 dark:text-cyan-400">
          Tiruchirappalli, India
        </span>
      </div>
    </div>
  );
}
