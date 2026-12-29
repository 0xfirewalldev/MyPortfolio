export interface WorkUseCase {
  title: string;
  summary: string;
}

export type WorkStatus = "PRODUCTION" | "DEPLOYED" | "SECURED" | "ACTIVE";
export type WorkLevel = "Professional" | "Intermediate" | "Beginner";

export interface WorkItem {
  slug: string;
  num: string;
  title: string;
  category: string;
  level: WorkLevel;
  type: string;
  description: string;
  tech: string[];
  href: string;
  domain: string;
  github: string;
  status: WorkStatus;
  isClient: boolean;
  useCases: WorkUseCase[];
  architectureNotes: string[];
}

/** A work has a live site only when its primary link is not just its source repository. */
export const isLiveSite = (work: WorkItem): boolean =>
  Boolean(work.href) && work.href !== work.github;

/** Describes what the work's primary link actually opens. */
export const workLinkLabel = (work: WorkItem): string =>
  isLiveSite(work) ? `Visit ${work.title} live website` : `View ${work.title} source code`;

export const clientWorks: WorkItem[] = [
  {
    slug: "ea-atelier",
    num: "001",
    title: "E&A Atelier",
    category: "Luxury E-Commerce Storefront",
    level: "Intermediate",
    type: "Client Deliverable",
    description:
      "Polished artisanal crochet e-commerce platform featuring dynamic category filtering, bespoke aesthetics, and an optimized cart system.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "https://eaatelier.vercel.app",
    domain: "eaatelier.vercel.app",
    github: "https://github.com/0xfirewalldev/E-A_Atelier",
    status: "DEPLOYED",
    isClient: true,
    useCases: [
      {
        title: "Bespoke Luxury Merchandising",
        summary:
          "Enables independent fashion ateliers to showcase handcrafted collections with editorial-grade photography, sizing details, and category-driven discovery.",
      },
      {
        title: "Frictionless Client Checkout Flow",
        summary:
          "Streamlines browsing-to-order conversion with persistent cart state, instant variant selection, and responsive mobile-first navigation.",
      },
      {
        title: "Rapid Brand & Catalog Updates",
        summary:
          "Provides a modular Next.js storefront structure so seasonal drops and limited-run pieces can be published with zero layout regressions.",
      },
    ],
    architectureNotes: [
      "Server-rendered product views with TypeScript-safe catalog schemas for fast initial paint.",
      "Responsive layout engineered to preserve visual hierarchy across mobile and desktop viewports.",
    ],
  },
];

export const engineeringWorks: WorkItem[] = [
  {
    slug: "sizer-io",
    num: "002",
    title: "Sizer.io",
    category: "Full-Stack Risk Engine",
    level: "Professional",
    type: "Independent Project",
    description:
      "Next.js risk management and position analytics application featuring live TradingView integration, position sizing algorithms, and 1% capital calculators.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "TradingView API"],
    href: "https://sizer-io-eosin.vercel.app",
    domain: "sizer-io-eosin.vercel.app",
    github: "https://github.com/0xfirewalldev/Sizer.io",
    status: "PRODUCTION",
    isClient: false,
    useCases: [
      {
        title: "Pre-Trade Capital & Risk Allocation",
        summary:
          "Calculates exact lot or share sizes from account equity, stop-loss distance, and a strict 1% risk-per-trade ceiling before order entry.",
      },
      {
        title: "Live Market Context & Charting",
        summary:
          "Pairs embedded TradingView price feeds with real-time risk-to-reward projections so traders validate setups in a single workspace.",
      },
      {
        title: "Drawdown Prevention & Discipline",
        summary:
          "Eliminates manual spreadsheet errors during volatile sessions by enforcing deterministic position limits across multiple instruments.",
      },
    ],
    architectureNotes: [
      "Deterministic client-side sizing formulas typed end-to-end in TypeScript.",
      "Zero-latency calculation updates synchronized with TradingView widget state.",
    ],
  },
  {
    slug: "vertex-canvas",
    num: "003",
    title: "Vertex Canvas",
    category: "Project Management Space",
    level: "Professional",
    type: "Security Architecture",
    description:
      "Real-time collaborative Kanban workspace secured with HMAC-SHA256 signed session cookies, RBAC permissions, and OAuth PKCE authentication.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "OAuth PKCE"],
    href: "https://vertexcanvas.vercel.app",
    domain: "vertexcanvas.vercel.app",
    github: "https://github.com/0xfirewalldev",
    status: "SECURED",
    isClient: false,
    useCases: [
      {
        title: "Multi-Tenant Team Sprint Coordination",
        summary:
          "Organizes engineering roadmaps, task ownership, and live board transitions across distributed teams with persistent PostgreSQL backing.",
      },
      {
        title: "Role-Gated Workspace Administration",
        summary:
          "Enforces least-privilege RBAC policies on every mutation so only authorized workspace members can alter board state or invite collaborators.",
      },
      {
        title: "Tamper-Resistant Session Management",
        summary:
          "Protects authenticated sessions against forgery and token interception using OAuth 2.0 PKCE flows and HMAC-SHA256 signed cookies.",
      },
    ],
    architectureNotes: [
      "Server-side authorization checks paired with Prisma relational schemas in PostgreSQL.",
      "Defense-in-depth session layer designed against CSRF, IDOR, and privilege escalation.",
    ],
  },
  {
    slug: "vulntrack-lite",
    num: "004",
    title: "VulnTrack Lite",
    category: "Vulnerability Dashboard",
    level: "Intermediate",
    type: "Threat Intelligence",
    description:
      "Lightweight threat intelligence monitoring engine built with Python and FastAPI, paired with 3D motion graphs for real-time CVE analysis.",
    tech: ["Python", "FastAPI", "SQLite", "Framer Motion"],
    href: "https://github.com/0xfirewalldev/VulnTrack-Lite",
    domain: "github.com/0xfirewalldev/VulnTrack-Lite",
    github: "https://github.com/0xfirewalldev/VulnTrack-Lite",
    status: "ACTIVE",
    isClient: false,
    useCases: [
      {
        title: "Continuous CVE Triage & Prioritization",
        summary:
          "Aggregates incoming vulnerability advisories into a fast SQLite-backed feed so AppSec teams can spot critical exposures immediately.",
      },
      {
        title: "Visual Attack-Surface Mapping",
        summary:
          "Renders interactive 3D motion graphs to reveal relationships between affected packages, severity scores, and remediation status.",
      },
      {
        title: "Self-Hosted Security Operations",
        summary:
          "Runs as a low-footprint FastAPI service suited for internal security labs and authorized engagement tracking without heavy infrastructure.",
      },
    ],
    architectureNotes: [
      "Async Python FastAPI endpoints serving normalized CVE records from SQLite.",
      "Interactive frontend visualization powered by hardware-accelerated motion primitives.",
    ],
  },
  {
    slug: "cordon",
    num: "005",
    title: "Cordon",
    category: "Fail-Closed Security Platform",
    level: "Professional",
    type: "Security Architecture",
    description:
      "TypeScript monorepo platform for authorizing, executing, and auditing security tooling against explicit engagement scopes, with DNS-rebinding-resistant egress and a tamper-evident audit chain.",
    tech: ["TypeScript", "Next.js", "Node.js", "SQLite", "Zod", "Docker"],
    href: "https://github.com/0xfirewalldev/Cordon",
    domain: "github.com/0xfirewalldev/Cordon",
    github: "https://github.com/0xfirewalldev/Cordon",
    status: "ACTIVE",
    isClient: false,
    useCases: [
      {
        title: "Scope Enforcement Before Any Socket Opens",
        summary:
          "Compiles include/exclude rules into a content-addressed scope version and evaluates every target against it before a tool is allowed to open a connection.",
      },
      {
        title: "Two-Person Scope Approval",
        summary:
          "A scope version cannot be enforced until a different operator approves it, and only the most recent approval is active, blocking silent rollback to broader access.",
      },
      {
        title: "Tamper-Evident Audit Trail",
        summary:
          "Every authorization decision and connection attempt is appended to a per-engagement SHA-256 hash chain that the dashboard and reports verify before trusting a record.",
      },
    ],
    architectureNotes: [
      "Hop-by-hop DNS verification of every CNAME and resolved A/AAAA record against the compiled scope, with an IP-pinned egress proxy that disables Node's built-in lookups and connects only to allowlisted (ip, port) pairs.",
      "npm workspaces monorepo (canonical JSON, schemas, scope, audit, gate, egress proxy, runner, tools, db, report) behind a Next.js dashboard with SQLite persistence.",
      "Operator sessions issued as HttpOnly SameSite=Strict cookies, with Host/Origin allowlist validation on every state-changing API route.",
      "Optional kernel-level egress isolation using unshare network namespaces and default-deny iptables rules that permit only the proxy and broker ports.",
    ],
  },
  {
    slug: "leaklens",
    num: "006",
    title: "LeakLens",
    category: "Zero-Upload Secret Scanner",
    level: "Professional",
    type: "Security Tooling",
    description:
      "Zero-upload secret scanner with 37 detectors, a browser playground, a zero-dependency CLI and a GitHub Action — all sharing one framework-free TypeScript core that never sends a byte of scanned content off the machine.",
    tech: ["TypeScript", "React", "Vite", "Node.js", "GitHub Actions"],
    href: "https://leaklens-psi.vercel.app",
    domain: "leaklens-psi.vercel.app",
    github: "https://github.com/0xfirewalldev/leaklens",
    status: "PRODUCTION",
    isClient: false,
    useCases: [
      {
        title: "Pre-Commit Triage Without Uploading Code",
        summary:
          "Scans diffs, .env files and configs entirely in the browser tab, so developers can check a suspicious staging file on a locked-down machine without handing source code to a third-party scanner.",
      },
      {
        title: "CI Gate With A Real Exit Contract",
        summary:
          "The GitHub Action fails the build on findings at or above a chosen severity, and a bad argument exits 2 so a typo in the workflow never silently passes as a clean scan.",
      },
      {
        title: "Shareable Reports That Do Not Leak The Leak",
        summary:
          "Every finding is redacted before it is rendered, keeping the host and key prefix readable while masking the secret, so a report can be pasted into a ticket or incident channel safely.",
      },
    ],
    architectureNotes: [
      "One framework-free core (detectors, entropy, scan, scoring) shared by the React playground, the bundled CLI and the composite Action, so all three surfaces produce identical findings.",
      "Detection pipeline runs named detectors before generic heuristics, drops placeholder and low-entropy values, collapses a secret nested inside a larger finding, then scores critical 34 / high 16 / medium 6 / low 2 capped at 100.",
      "CLI ships as a single bundled file with no runtime dependencies, gated by a documented exit-code contract (0 clean, 1 findings at or above --fail-on, 2 bad arguments).",
      "The web app performs no network requests after load — no analytics, no CDN fonts, no error reporting — and the README states the tool's limits rather than implying validation it cannot do.",
    ],
  },
  {
    slug: "secret-check",
    num: "007",
    title: "secret-check",
    category: "GitHub Action Secret Scanner",
    level: "Professional",
    type: "Security Tooling",
    description:
      "GitHub Action that catches leaked secrets in pull requests with the LeakLens engine. It scans only the changed files, posts one comment with every value masked, and fails the check when a key looks real.",
    tech: ["TypeScript", "Node.js", "GitHub Actions", "LeakLens Engine"],
    href: "https://github.com/0xfirewalldev/secret-check",
    domain: "github.com/0xfirewalldev/secret-check",
    github: "https://github.com/0xfirewalldev/secret-check",
    status: "PRODUCTION",
    isClient: false,
    useCases: [
      {
        title: "Catch Leaks Before the Merge",
        summary:
          "Scans only the files a pull request changes, so each run stays fast and the output stays short enough for a reviewer to read.",
      },
      {
        title: "One Masked Comment Reviewers Can Trust",
        summary:
          "Posts a single comment with severity, file, line, detector and a masked value. New commits edit that comment, and a clean pull request removes it.",
      },
      {
        title: "A Gate That Cannot Pass on a Typo",
        summary:
          "Exits 1 when findings reach the fail-on level and exits 2 on bad input, so a mistake in a workflow file never looks like a clean scan.",
      },
    ],
    architectureNotes: [
      "Composite Action that bundles the LeakLens engine at a pinned commit (engine/leaklens.js), so setup downloads no scanner and the pull request and browser tools share one detector set.",
      "Uses the workflow GITHUB_TOKEN with only contents: read and pull-requests: write. No API key and no account are needed.",
      "8 end-to-end tests run against a mock GitHub API, so npm test needs no network and no real token.",
      "README states the limits: pattern matching, no git history, misses keys written in prose, and forks get a read-only token so comments are skipped.",
    ],
  },
];

export const allWorks: WorkItem[] = [...clientWorks, ...engineeringWorks];

export const statusStyles: Record<WorkStatus, { dot: string; badge: string }> = {
  PRODUCTION: {
    dot: "bg-lime-500",
    badge:
      "border-lime-200 bg-lime-50/60 text-lime-700 dark:border-lime-800/70 dark:bg-lime-950/50 dark:text-lime-400",
  },
  DEPLOYED: {
    dot: "bg-emerald-500",
    badge:
      "border-emerald-200 bg-emerald-50/60 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-400",
  },
  SECURED: {
    dot: "bg-blue-500",
    badge:
      "border-blue-200 bg-blue-50/60 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-400",
  },
  ACTIVE: {
    dot: "bg-amber-500",
    badge:
      "border-amber-200 bg-amber-50/60 text-amber-700 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-400",
  },
};

export const levelStyles: Record<WorkLevel, { badge: string }> = {
  Professional: {
    badge:
      "border-purple-200 bg-purple-50/70 text-purple-700 dark:border-purple-800/70 dark:bg-purple-950/50 dark:text-purple-300",
  },
  Intermediate: {
    badge:
      "border-sky-200 bg-sky-50/70 text-sky-700 dark:border-sky-800/70 dark:bg-sky-950/50 dark:text-sky-300",
  },
  Beginner: {
    badge:
      "border-zinc-200 bg-zinc-50/70 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300",
  },
};
