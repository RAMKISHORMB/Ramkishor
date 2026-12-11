import type {
  LinuxLabCommandDemo,
  LinuxLabModuleSummary,
  QueueLabScenario,
  SignatureAchievementItem,
  SignatureTechLayer,
  SignatureTimelineStep,
  TaskOpsFlowMode,
} from "@/types/portfolio";

export const signatureAchievements: SignatureAchievementItem[] = [
  {
    id: "queuelab",
    number: "01",
    title: "QueueLab",
    subtitle: "Distributed Asynchronous Job Processing System",
    category: "Distributed Backend Architecture",
    statusBadge: "AT-LEAST-ONCE PROCESSING",
    summary:
      "Fault-tolerant asynchronous job queue and background worker engine separating API ingress from slow execution using Redis queues, independent worker loops, exponential retry backoff, Dead-Letter Queue isolation, and PostgreSQL persistence.",
    engineeringDetails: [
      "Decouples synchronous HTTP request acceptance from heavy asynchronous task execution across an API Gateway, Redis broker, and worker pool.",
      "Guarantees at-least-once processing semantics with idempotent PostgreSQL state transitions (`queued`, `running`, `retrying`, `completed`, `dead_letter`).",
      "Handles transient worker failures via bounded retries and routes exhausted jobs into a Dead-Letter Queue for inspection or requeueing.",
      "Includes orphan recovery sweeps for stale locks left behind by unexpected worker terminations.",
    ],
    verifiedHighlights: [
      "15 backend tests passed",
      "3 GitHub Actions CI jobs passed",
      "At-least-once processing model",
      "Interactive architecture demonstration",
    ],
    techStack: [
      "FastAPI",
      "Redis",
      "PostgreSQL",
      "Docker Compose",
      "React",
      "GitHub Actions",
    ],
    repoUrl: "https://github.com/RAMKISHORMB/QueueLab",
    scopeNote:
      "Interactive architecture demonstration — packets and failure states below illustrate QueueLab's verified at-least-once lifecycle.",
  },
  {
    id: "taskops",
    number: "02",
    title: "TaskOps",
    subtitle: "Full-Stack Containerized Application Platform",
    category: "Full-Stack & Container Architecture",
    statusBadge: "3-SERVICE DOCKER STACK",
    summary:
      "Multi-container full-stack task management platform routing React SPA traffic and API requests through an Nginx reverse proxy into a FastAPI backend backed by persistent PostgreSQL storage and Alembic migrations.",
    engineeringDetails: [
      "Structured as a 3-service Docker Compose architecture (`db`, `backend`, `web`) with healthcheck dependency ordering and bridge networking.",
      "Enforces JWT authentication, bcrypt password hashing, per-user ownership isolation, and typed Pydantic v2 validation.",
      "Uses Nginx as a unified origin reverse proxy forwarding `/api/*` calls to FastAPI while serving the compiled Vite + React bundle.",
      "Verified locally through live Docker Compose smoke tests, end-to-end browser workflow checks, and GitHub Actions CI.",
    ],
    verifiedHighlights: [
      "3 backend API tests passed",
      "Frontend production build passed",
      "Live Docker Compose smoke tests passed",
      "Browser workflow verification completed",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Nginx",
      "FastAPI",
      "PostgreSQL",
      "Docker Compose",
    ],
    repoUrl: "https://github.com/RAMKISHORMB/TaskOps",
    scopeNote:
      "Verified across local Docker Compose orchestration and CI; designed with container portability without claiming live AWS production hosting.",
  },
  {
    id: "linux-devops-lab",
    number: "03",
    title: "Linux & DevOps Engineering Mastery Lab",
    subtitle: "18 Structured Modules · 16 Automation Scripts",
    category: "Systems, Scripting & DevOps Practice",
    statusBadge: "18 MODULES · 16 SCRIPTS",
    summary:
      "Hands-on systems administration and DevOps practice workspace spanning process diagnostics, shell scripting, systemd & networking fundamentals, Docker Compose orchestration, Nginx configuration, GitHub Actions CI workflows, and AWS EC2 deployment preparation.",
    engineeringDetails: [
      "Built 18 progressive hands-on engineering modules covering POSIX shell fundamentals, permissions, process signals, networking checks, and service troubleshooting.",
      "Authored 16 reusable automation scripts including `sysmon` resource inspectors, checksum-verified `backup` routines, service `healthcheck` probes, and log analyzers.",
      "Practiced reproducible Docker Compose networking, Nginx upstream proxying, and multi-job CI validation.",
      "Prepared EC2 provisioning checklists, security-group hardening notes, and deployment automation scripts (deployment preparation — not live AWS production).",
    ],
    verifiedHighlights: [
      "18 interactive engineering modules",
      "16 Linux & automation scripts",
      "Docker, Nginx & CI workflow drills",
      "EC2 deployment preparation scripts",
    ],
    techStack: [
      "Linux / Bash",
      "POSIX Shell",
      "Nginx",
      "Docker Compose",
      "GitHub Actions",
      "EC2 Prep Scripts",
    ],
    scopeNote:
      "Simulated terminal demonstration — command previews illustrate repeatable workflows practiced in the local mastery workspace. AWS work covers EC2 deployment preparation.",
  },
  {
    id: "orcaster-pr-116",
    number: "04",
    title: "Open-Source Contribution — OrCaster PR #116",
    subtitle: "Upstream Bug Fix Merged into AInvirion/orcaster",
    category: "Open-Source Engineering",
    statusBadge: "MERGED UPSTREAM",
    summary:
      "Diagnosed and resolved issue #48 in `AInvirion/orcaster` where PostgreSQL positive and negative infinity `expires_at` timestamps triggered unhandled HTTP 500 errors on invitation workflows, centralizing bounds-safe comparisons in `is_expired()`.",
    engineeringDetails: [
      "Audited invitation token validation paths to trace `OverflowError` / naive-vs-aware comparison crashes caused by PostgreSQL `infinity` and `-infinity` timestamps.",
      "Introduced a shared `is_expired()` utility preserving finite timezone-aware comparisons while safely classifying `datetime.max` / `datetime.min` infinity sentinels.",
      "Replaced three unsafe comparison sites and added unit and integration regression tests verifying finite, infinite, and expired cases.",
      "Aligned repository-local Git commit author identity, completed personal CLA acceptance, passed all 16 CI/CodeQL/package checks, and had the PR merged into `main` on December 11, 2026 (with maintainer changelog integration under Unreleased).",
    ],
    verifiedHighlights: [
      "Merged into upstream main (Dec 11, 2026 IST)",
      "16 CI, lint, CodeQL & wheel checks passed",
      "fix(auth): handle infinite invitation expiry timestamps",
      "Maintainer integrated changelog into Unreleased",
    ],
    techStack: [
      "Python 3.13",
      "PostgreSQL",
      "FastAPI",
      "Pytest",
      "Ruff",
      "CodeQL & GitHub Actions",
    ],
    referenceUrl: "https://github.com/AInvirion/orcaster/pull/116",
    referenceLabel: "View Pull Request #116",
    repoUrl: "https://github.com/AInvirion/orcaster",
    scopeNote:
      "Public upstream contribution merged into AInvirion/orcaster main branch after passing all 16 repository verification checks.",
  },
  {
    id: "published-patent",
    number: "05",
    title: "QR-Based Offline–Online OP Registration and Emergency Triage System",
    subtitle: "Published Patent Concept & Clinical Continuity Workflow",
    category: "Healthcare Systems Innovation",
    statusBadge: "PUBLISHED PATENT",
    summary:
      "Published patent detailing a resilient QR-enabled outpatient (OP) registration and emergency triage workflow built to maintain patient intake continuity across both offline point-of-care conditions and synchronized online hospital systems.",
    engineeringDetails: [
      "Addresses clinic congestion and intermittent connectivity bottlenecks during outpatient intake and urgent triage handoffs.",
      "Encodes structured patient registration context into portable QR payloads usable even when live network connectivity drops.",
      "Reconciles locally captured registration records with online clinical triage queues once synchronization is restored.",
      "Official publication number and bibliographic filing record slot is reserved below and intentionally omitted until added directly from official gazette records.",
    ],
    verifiedHighlights: [
      "Status: Published Patent",
      "Domain: Healthcare OP & Emergency Triage",
      "Offline-resilient QR intake workflow",
      "Official publication record slot reserved",
    ],
    techStack: [
      "QR Encoding",
      "Offline-First Sync",
      "OP Registration",
      "Emergency Triage",
      "Healthcare Workflow",
    ],
    scopeNote:
      "Conceptual workflow representation of the published patent architecture. No patent number, filing date, or grant claim is invented here.",
  },
  {
    id: "hennge-gip",
    number: "06",
    title: "HENNGE Global Internship Program",
    subtitle: "Full-Stack Engineering Pathway · Tokyo, Japan",
    category: "International Engineering Candidacy",
    statusBadge: "APPLICATION SUBMITTED — AWAITING REVIEW",
    summary:
      "Completed the HENNGE Global Internship Program coding challenge and submitted the full application dossier (Information Completion Form, CV, and Cover Letter) targeting Batch 2 (June 1 – July 16, 2027) in Tokyo.",
    engineeringDetails: [
      "Built and documented verifiable full-stack, distributed, containerized, and open-source software engineering projects ahead of the application.",
      "Completed the technical coding challenge and prepared targeted Full-Stack application materials.",
      "Submitted all required application components for Batch 2 (June 1 – July 16, 2027) and currently awaiting application review.",
    ],
    verifiedHighlights: [
      "Cohort: Batch 2 (June 1 – July 16, 2027)",
      "Coding Challenge completed",
      "Form, CV & Cover Letter submitted",
      "Status: Awaiting Application Review",
    ],
    techStack: [
      "Full-Stack Pathway",
      "Python / TypeScript",
      "Docker & Linux",
      "Distributed Systems",
      "Tokyo · On-Site / Global",
    ],
    referenceUrl: "https://hennge.com/global",
    referenceLabel: "HENNGE GIP Program",
    scopeNote:
      "Status reflects submitted application awaiting review — no interview invitation, selection, or offer is claimed.",
  },
];

export const queueLabNodes: SignatureTechLayer[] = [
  {
    id: "gateway",
    name: "API Gateway",
    role: "Ingress & Schema Validation",
    details: [
      "Accepts POST /jobs requests cleanly with Pydantic schema checks",
      "Enqueues serialized job payloads to Redis without blocking HTTP callers",
      "Returns deterministic job IDs (`202 Accepted` pattern) for status polling",
    ],
  },
  {
    id: "redis",
    name: "Redis Queue",
    role: "Asynchronous Broker",
    details: [
      "Decouples bursty client traffic from asynchronous worker throughput",
      "Maintains ordered pending lists, scheduled retry slots, and lease timestamps",
      "Enables multiple worker processes to pull independent jobs concurrently",
    ],
  },
  {
    id: "workers",
    name: "Worker Pool",
    role: "At-Least-Once Executors",
    details: [
      "Polls Redis for pending work and acquires time-bounded execution leases",
      "Executes handlers with idempotent state checks for safe re-delivery",
      "Implements exponential backoff delays before re-queueing transient errors",
    ],
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    role: "Durable State Store",
    details: [
      "Persists job definitions, attempt counters, error traces, and timestamps",
      "Tracks explicit finite states: queued, running, retrying, completed, dead_letter",
      "Provides consistent auditability across worker restarts",
    ],
  },
  {
    id: "dlq",
    name: "Dead-Letter Queue",
    role: "Fault Isolation",
    details: [
      "Captures jobs that exceed maximum configured retry attempts",
      "Prevents poison-pill payloads from starving healthy worker capacity",
      "Allows operators to inspect failure payloads and trigger controlled requeues",
    ],
  },
];

export const queueLabScenarios: QueueLabScenario[] = [
  {
    id: "normal",
    label: "Normal Dispatch",
    badge: "HEALTHY FLOW",
    description:
      "API accepts job, pushes ID onto Redis, worker executes cleanly, and PostgreSQL records completed state.",
    packetPath: ["gateway", "redis", "workers", "postgres"],
    activeNodeIds: ["gateway", "redis", "workers", "postgres"],
    statusLines: [
      "POST /api/jobs -> 202 Accepted (job_8412 queued)",
      "REDIS RPUSH queue:default job_8412",
      "WORKER-02 lease acquired -> handler OK (142 ms)",
      "POSTGRES UPDATE status='completed' attempt=1",
    ],
  },
  {
    id: "retry",
    label: "Retry Backoff",
    badge: "TRANSIENT FAULT",
    description:
      "Transient downstream timeout increments attempt counter, schedules exponential backoff, and succeeds on attempt 2.",
    packetPath: ["gateway", "redis", "workers", "redis", "workers", "postgres"],
    activeNodeIds: ["redis", "workers", "postgres"],
    statusLines: [
      "ATTEMPT 1: Worker timeout -> scheduling retry (+2s backoff)",
      "POSTGRES UPDATE status='retrying' attempts=1/3",
      "ATTEMPT 2: Worker re-pulled job_8412 -> handler OK",
      "POSTGRES UPDATE status='completed' (at-least-once satisfied)",
    ],
  },
  {
    id: "dlq",
    label: "DLQ Isolation",
    badge: "MAX RETRIES",
    description:
      "Poison payload fails all retry attempts and is safely diverted into the Dead-Letter Queue without stalling other tasks.",
    packetPath: ["workers", "dlq", "postgres"],
    activeNodeIds: ["workers", "dlq", "postgres"],
    statusLines: [
      "ATTEMPT 3/3 FAILED: Validation error on external payload",
      "BROKER MOVE job_8419 -> queue:dead_letter",
      "POSTGRES UPDATE status='dead_letter' last_error='HTTP_422'",
      "WORKER POOL remains unblocked for subsequent queue items",
    ],
  },
  {
    id: "recovery",
    label: "Orphan Recovery",
    badge: "LEASE SWEEP",
    description:
      "Sweeper detects expired worker lease after simulated worker crash and re-queues the orphan job safely.",
    packetPath: ["postgres", "redis", "workers"],
    activeNodeIds: ["postgres", "redis", "workers"],
    statusLines: [
      "SWEEPER: job_8425 stuck in 'running' past lease_expires_at",
      "ORPHAN DETECTED: Original worker heartbeat missing",
      "RECOVER: Re-enqueued job_8425 -> queue:default",
      "WORKER-01 picks up idempotent recovery run cleanly",
    ],
  },
];

export const taskOpsLayers: SignatureTechLayer[] = [
  {
    id: "web",
    name: "React Frontend (`web`)",
    role: "TypeScript SPA · Static Assets",
    details: [
      "Compiled TypeScript + Vite React dashboard for auth and task CRUD",
      "Issues same-origin `/api/*` requests without hardcoded localhost ports",
      "Verified production build + automated browser workflow checks",
    ],
  },
  {
    id: "nginx",
    name: "Nginx Reverse Proxy",
    role: "Unified Origin Routing",
    details: [
      "Serves built React static assets on container ingress port",
      "Proxies `/api/*` upstream to FastAPI (`backend:8000`) inside Docker network",
      "Eliminates cross-origin friction cleanly between frontend and API",
    ],
  },
  {
    id: "backend",
    name: "FastAPI Backend (`backend`)",
    role: "JWT Auth · REST API",
    details: [
      "Handles user registration, bcrypt verification, and signed JWT access tokens",
      "Enforces strict user-scoped task ownership across CRUD endpoints",
      "Exposes `/health` readiness endpoint and Alembic schema migrations",
    ],
  },
  {
    id: "db",
    name: "PostgreSQL (`db`)",
    role: "Persistent Volume Storage",
    details: [
      "Named Docker volume retains users and task rows across container restarts",
      "Gated by pg_isready Docker healthcheck before API boot",
      "Maintains normalized relational constraints between users and tasks",
    ],
  },
];

export const taskOpsFlowModes: TaskOpsFlowMode[] = [
  {
    id: "auth-jwt",
    label: "Auth & JWT Session",
    endpoint: "POST /api/auth/login",
    summary:
      "Browser submits credentials -> Nginx routes `/api/auth/login` -> FastAPI validates bcrypt hash against PostgreSQL -> issues bearer JWT.",
    steps: [
      "1. React login form posts email + password via Nginx `/api` proxy",
      "2. FastAPI verifies password hash stored in PostgreSQL `users` table",
      "3. Signed JWT token returned and attached to subsequent authenticated requests",
    ],
  },
  {
    id: "task-crud",
    label: "Task CRUD Lifecycle",
    endpoint: "GET / POST / PATCH / DELETE /api/tasks",
    summary:
      "Authenticated requests mutate task status, priority, and notes with schema validation and durable PostgreSQL commits.",
    steps: [
      "1. Request passes bearer JWT middleware dependency in FastAPI",
      "2. Pydantic validates payload and SQLAlchemy writes to `tasks` table",
      "3. Changes persist across `docker compose restart` via named volume",
    ],
  },
  {
    id: "multi-user",
    label: "User Isolation Guard",
    endpoint: "GET /api/tasks/{id}",
    summary:
      "Backend queries filter strictly by `owner_id == current_user.id`, blocking cross-user reads or mutations.",
    steps: [
      "1. JWT subject claim resolves current authenticated user ID",
      "2. Database query scopes every task lookup to `owner_id`",
      "3. Unauthorized access to another user's task ID returns clean 404/403",
    ],
  },
];

export const linuxLabCommands: LinuxLabCommandDemo[] = [
  {
    id: "sysmon",
    command: "./scripts/sysmon.sh --summary",
    category: "System Telemetry",
    description: "Samples CPU load, memory footprint, disk usage, and active socket listeners.",
    outputLines: [
      "[SYSMON] Host: ubuntu-wsl2-lab | Kernel: Linux x86_64",
      "CPU Load Avg   : 0.42, 0.38, 0.31 (healthy)",
      "Memory Used    : 3.8 GiB / 11.7 GiB (32.4%)",
      "Disk (/)       : 24% used — 182G available",
      "Sockets Listen : :80 (nginx), :8000 (fastapi), :5432 (postgres)",
    ],
  },
  {
    id: "backup",
    command: "./scripts/backup.sh --target /var/app/data --verify",
    category: "Backup & Checksum",
    description: "Packages timestamped archives and validates SHA-256 integrity.",
    outputLines: [
      "[BACKUP] Staging snapshot: app-data-2026-12-11.tar.gz",
      "[TAR] Archived 42 files (compressed: 1.84 MiB)",
      "[SHA256] Digest verified: 9d4a7c...e18b OK",
      "[RETENTION] Pruned archives older than 7 rotations",
    ],
  },
  {
    id: "docker",
    command: "docker compose ps --format table",
    category: "Container Stack",
    description: "Verifies running services, health status, and reverse-proxy bindings.",
    outputLines: [
      "SERVICE     STATUS                 PORTS",
      "db          Up (healthy)           5432/tcp",
      "backend     Up (healthy)           8000/tcp",
      "web         Up (healthy)           0.0.0.0:8080->80/tcp",
    ],
  },
  {
    id: "healthcheck",
    command: "./scripts/healthcheck.sh http://localhost:8080/api/health",
    category: "Service Probe",
    description: "Runs non-destructive HTTP readiness checks with clean exit codes.",
    outputLines: [
      "[PROBE] GET http://localhost:8080/api/health",
      "[HTTP] 200 OK (latency: 11ms)",
      "[JSON] {\"status\":\"ok\",\"database\":\"connected\"}",
      "[RESULT] All readiness assertions passed (exit 0)",
    ],
  },
  {
    id: "ci",
    command: "gh run list --limit 3",
    category: "CI Automation",
    description: "Audits automated repository workflow runs before deployment prep.",
    outputLines: [
      "STATUS  WORKFLOW                 BRANCH  CONCLUSION",
      "✓       Backend Pytest & Lint    main    success",
      "✓       Frontend Vite Build      main    success",
      "✓       Docker Compose Validate  main    success",
    ],
  },
];

export const linuxLabModules: LinuxLabModuleSummary[] = [
  { code: "M01–M03", title: "Shell, Permissions & Filesystems", focus: "POSIX navigation, chmod/chown, links & streams" },
  { code: "M04–M06", title: "Processes, Signals & Services", focus: "ps, ss/lsof, systemd units & journald inspection" },
  { code: "M07–M09", title: "Networking & Firewalls", focus: "DNS, curl/nc diagnostics, ports & SSH hardening" },
  { code: "M10–M12", title: "Bash Automation & Scripting", focus: "set -euo pipefail, logging, backups & health probes" },
  { code: "M13–M15", title: "Docker, Nginx & PostgreSQL", focus: "Multi-stage Dockerfiles, compose healthchecks & proxies" },
  { code: "M16–M18", title: "CI Workflows & EC2 Prep", focus: "GitHub Actions validation & AWS EC2 prep checklists" },
];

export const orcasterTimelineSteps: SignatureTimelineStep[] = [
  {
    step: 1,
    title: "Issue #48 Root-Cause Investigation",
    detail: "Traced HTTP 500 crashes when PostgreSQL infinity / -infinity expiry timestamps met Python comparisons.",
    status: "Verified",
  },
  {
    step: 2,
    title: "Shared `is_expired()` Utility",
    detail: "Centralized boundary-safe infinity handling and timezone-aware comparisons across all 3 invitation checks.",
    status: "Implemented",
  },
  {
    step: 3,
    title: "Unit & Integration Regression Tests",
    detail: "Added test coverage for finite past/future, PostgreSQL infinity, negative-infinity, and workflow routes.",
    status: "Tested",
  },
  {
    step: 4,
    title: "Git Author & Email Attribution Fix",
    detail: "Aligned repository-local commit author/committer identity cleanly to RAMKISHOR M B.",
    status: "Aligned",
  },
  {
    step: 5,
    title: "Personal CLA Acceptance Signed",
    detail: "Accepted the Contributor License Agreement and cleared `verification/cla-signed` check.",
    status: "Passed",
  },
  {
    step: 6,
    title: "16 CI, CodeQL & Packaging Checks Passed",
    detail: "Cleared server/client pytest suites, Ruff lint/format, CodeQL SAST, wheels, rootless Podman & link checks.",
    status: "16/16 Green",
  },
  {
    step: 7,
    title: "Merged into Upstream Main",
    detail: "Merged cleanly into AInvirion/orcaster:main on Dec 11, 2026 (IST) with changelog added under Unreleased.",
    status: "MERGED",
  },
];

export const patentWorkflowStages = [
  {
    id: "identification",
    step: "01",
    title: "Patient Identification",
    detail: "Initial outpatient / urgent arrival intake captures essential identity context at the point of entry.",
  },
  {
    id: "qr-registration",
    step: "02",
    title: "QR-Based Registration",
    detail: "Structured registration metadata is encoded into a scannable QR record for rapid handoff.",
  },
  {
    id: "sync-workflow",
    step: "03",
    title: "Offline / Online Workflow",
    detail: "Supports continuous intake during connectivity blackouts and synchronizes once online links recover.",
  },
  {
    id: "registration-data",
    step: "04",
    title: "Structured Registration Data",
    detail: "Validated patient intake fields remain readable across triage desks without duplicate manual re-entry.",
  },
  {
    id: "triage-support",
    step: "05",
    title: "Emergency Triage Support",
    detail: "Streams prioritized registration context to accelerate clinical emergency triage routing.",
  },
];

export const henngeMilestones: SignatureTimelineStep[] = [
  {
    step: 1,
    title: "Full-Stack & Systems Projects Built",
    detail: "Engineered QueueLab, TaskOps, RHYTHM-TRACE, BioChemX, ForgeSight & CLAVE with automated tests.",
    status: "Completed",
  },
  {
    step: 2,
    title: "Public GitHub Repositories Shipped",
    detail: "Published documented codebases with Docker Compose, CI pipelines, and engineering architecture notes.",
    status: "Completed",
  },
  {
    step: 3,
    title: "Open-Source PR #116 Merged",
    detail: "Landed bug fix and regression tests upstream in AInvirion/orcaster after passing all 16 checks.",
    status: "Completed",
  },
  {
    step: 4,
    title: "HENNGE Coding Challenge",
    detail: "Completed the technical programming assessment for the Global Internship Program pathway.",
    status: "Completed",
  },
  {
    step: 5,
    title: "Application Documents Submitted",
    detail: "Submitted Information Completion Form, tailored Full-Stack CV, and Cover Letter.",
    status: "Submitted",
  },
  {
    step: 6,
    title: "Application Review — Batch 2",
    detail: "Target cohort: June 1 – July 16, 2027 (Tokyo). Currently awaiting review outcome.",
    status: "Awaiting Review",
  },
];
