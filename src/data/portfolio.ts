export interface WorkItem {
  slug: string;
  category: "Infrastructure" | "Business context" | "Tooling";
  status: string;
  title: string;
  summary: string;
  liveUrl?: string;
  liveLabel?: string;
  videoSrc?: string;
  flow: string[];
  metrics: { value: string; label: string }[];
  stack: string[];
  role: string;
  context: string;
  timeframe: string;
  plainEnglish: string[];
  decisions: string[];
  problems?: { title: string; detail: string }[];
  nextSteps: string[];
}

export interface OpsStep {
  step: number;
  title: string;
  summary: string;
  command: string;
  output: string;
  note: string;
}

export interface RunbookNote {
  id: string;
  date: string;
  category: "Docker" | "Troubleshooting" | "SSH" | "Nginx";
  title: string;
  symptom: string;
  checked: string;
  cause: string;
  fix: string;
  prevention: string;
}

export const OPS_LOOP_STEPS: OpsStep[] = [
  {
    step: 1,
    title: "Observe",
    summary: "Continuous uptime monitors and logs catch changes before users report them.",
    command: "status check · adindafz.my.id",
    output: "HTTPS 200 OK · Monitored continuously via public status page",
    note: "External traffic enters strictly through Nginx HTTPS.",
  },
  {
    step: 2,
    title: "Diagnose",
    summary: "Inspect real logs and verify config syntax before touching production.",
    command: "nginx -t · container logs",
    output: "Syntax OK · Root cause verified from server logs",
    note: "Checking logs first prevents guesswork and blind restarts.",
  },
  {
    step: 3,
    title: "Fix",
    summary: "Apply the smallest verified change and confirm recovery from outside.",
    command: "reload proxy · verify health",
    output: "Service healthy · Zero exposed internal ports",
    note: "Internal services stay isolated behind the reverse proxy.",
  },
  {
    step: 4,
    title: "Document",
    summary: "Save every fix as a clean runbook so recovery never relies on memory.",
    command: "save runbook → /notes",
    output: "7 real troubleshooting notes documented and searchable",
    note: "Published openly in /notes as an operational log.",
  },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    slug: "vps-blueprint",
    category: "Infrastructure",
    status: "Live",
    title: "Self-hosted VPS blueprint",
    summary: "An Ubuntu 24.04 server hardened from scratch with SSH keys, UFW, Fail2ban, Nginx security headers, daily SHA256 backups, and Uptime Kuma Telegram alerts.",
    liveUrl: "https://status.adindafz.my.id/",
    liveLabel: "Open live status ↗",
    videoSrc: "/videos/vps-blueprint.mp4",
    flow: ["SumoPod DNS", "UFW (22, 80, 443)", "Nginx Hardened TLS", "Static + Kuma + Cron Backup"],
    metrics: [
      { value: "1", label: "Self-managed VPS (2 GB RAM)" },
      { value: "5", label: "Active security headers" },
      { value: "7d", label: "Automated SHA256 backup retention" },
    ],
    stack: ["Ubuntu 24.04", "Nginx", "Docker Compose", "UFW", "Fail2ban", "Let's Encrypt", "Uptime Kuma v2", "Telegram Bot"],
    role: "Solo setup and operations",
    context: "Personal VPS hosting adindafz.my.id, status.adindafz.my.id, and adindafz.my.id/radar/",
    timeframe: "Dec 2026",
    plainEnglish: [
      "Visitors only reach Nginx over HTTPS with HSTS, rate limiting (HTTP 429), and dotfile blocking; internal services stay bound to 127.0.0.1.",
      "Password and root SSH logins are disabled; daily cron backups archive Uptime Kuma data and Nginx configs with SHA256 verification and restore drills.",
      "Uptime Kuma v2 monitors the live domain and dispatches real-time Telegram alerts on downtime.",
    ],
    decisions: [
      "Chose Docker Compose + systemd over Kubernetes because a single 2 GB VPS does not need cluster overhead.",
      "Extracted Nginx security headers into /etc/nginx/snippets/security-headers.conf so location-level Cache-Control blocks never drop parent headers.",
      "Used limit_req_status 429 instead of default 503 so downstream log monitoring cleanly separates rate limits from real 5xx errors.",
    ],
    problems: [
      {
        title: "Uptime Kuma v1 image deprecation warning",
        detail: "Switched cleanly from louislam/uptime-kuma:1 to louislam/uptime-kuma:2 before configuring monitors.",
      },
      {
        title: "Database setup Next button disabled",
        detail: "Inspected /setup-database-info and found no database pre-selected by default; selecting SQLite unlocked setup.",
      },
      {
        title: "SSH Broken Pipe on idle terminal",
        detail: "Added ServerAliveInterval 30 and a dedicated host alias in ~/.ssh/config so sessions stay connected.",
      },
    ],
    nextSteps: [
      "Re-run GitHub Actions auto-deploy once personal account billing hold is cleared (workflow ready in .github/workflows/deploy.yml).",
      "Add off-site encrypted backup copy to object storage alongside local 7-day retention.",
    ],
  },
  {
    slug: "incident-notes",
    category: "Infrastructure",
    status: "Live · /radar/",
    title: "Incident Radar (log-first dashboard)",
    summary: "A lightweight, zero-dependency Python + SQLite incident and log insight dashboard running live at adindafz.my.id/radar/ on a 2 GB VPS.",
    liveUrl: "https://adindafz.my.id/radar/",
    liveLabel: "Open live /radar/ ↗",
    videoSrc: "/videos/incident-radar.mp4",
    flow: ["Nginx Logs + Docker", "5 Deterministic Rules", "SQLite Lifecycle", "Telegram Alert + UI"],
    metrics: [
      { value: "5", label: "Deterministic detection rules" },
      { value: "~25 MB", label: "RAM footprint (128M cap)" },
      { value: "30s", label: "Live collector scan interval" },
    ],
    stack: ["Python 3 Stdlib", "SQLite", "systemd", "Nginx Logs", "Docker Health", "Telegram Bot"],
    role: "Solo design, build, and operations",
    context: "Live public read-only dashboard at adindafz.my.id/radar/ with token-gated admin actions",
    timeframe: "Dec 2026",
    plainEnglish: [
      "Enterprise ITSM tools like Ivanti and ELK stacks are too heavy for a single 2 GB VPS, so I built a lean log-first alternative.",
      "Every 30 seconds, the collector parses live Nginx access logs (with SHA256 IP masking), checks Docker container state, and reads host RAM/Disk/Load vitals.",
      "Five deterministic rules (5xx errors, 404/403 scanner spikes, HTTP 429 rate limits, container down, and >85% resource pressure) open SQLite incidents with runbook commands and Telegram alerts.",
    ],
    decisions: [
      "Built on pure Python 3 standard library + SQLite with zero pip dependencies to keep RAM around 25 MB under systemd MemoryMax=128M.",
      "Ran under least-privilege Linux groups (User=ubuntu, Group=adm, SupplementaryGroups=docker) instead of root.",
      "Separated public read-only visibility from token-gated admin transitions (OPEN → INVESTIGATING → RESOLVED).",
    ],
    problems: [
      {
        title: "Avoiding privacy leaks from raw visitor IPs",
        detail: "Hashed every client IP with a server-side salt (sha256[:8] → ip#xxxxxxxx) before storing or rendering signals publicly.",
      },
      {
        title: "Preventing self-polling noise in log metrics",
        detail: "Filtered /radar/api/ paths out of the Nginx traffic summary so dashboard refreshes never distort site traffic counters.",
      },
    ],
    nextSteps: [
      "Add optional weekly Markdown incident digest export for /notes.",
      "Add log-retention rollover metrics to track 30-day 4xx/5xx trends.",
    ],
  },
  {
    slug: "erp-lms-infra",
    category: "Infrastructure",
    status: "Production",
    title: "Internal ERP and LMS operations",
    summary: "Production Linux, Nginx, Cloudflare, PostgreSQL, and AWS SES infrastructure hosting an internal ERP, alongside QA/QC, bug reporting, and feature coordination for the company's LMS.",
    videoSrc: "/videos/erp-lms-infra.mp4",
    flow: ["Cloudflare", "Nginx reverse proxy", "Internal ERP", "PostgreSQL + AWS SES"],
    metrics: [
      { value: "1", label: "Production VPS managed" },
      { value: "QA/QC", label: "LMS bug triage & feature specs" },
      { value: "In dev", label: "Standalone internal LMS" },
    ],
    stack: ["Ubuntu", "Cloudflare", "Nginx", "Next.js", "PostgreSQL", "AWS SES", "QA/QC"],
    role: "IT Officer",
    context: "Sanitized overview of production workplace architecture and LMS QA responsibilities (no private domains or IPs)",
    timeframe: "2026 to present",
    plainEnglish: [
      "Cloudflare sits in front of the origin server to cache static assets and shield the server IP.",
      "Nginx handles reverse proxying and HTTPS to the internal ERP web application, while PostgreSQL stays off the public internet.",
      "For the current vendor-managed LMS, my role focuses on QA/QC testing, structured bug reporting, and feature request coordination while an internal version is being developed.",
    ],
    decisions: [
      "Kept database access private to the application layer instead of exposing PostgreSQL externally.",
      "Maintained clear separation between staging keys and personal VPS credentials.",
      "Tracked LMS bugs and feature requests systematically to speed up handoffs between operations and developers.",
    ],
    nextSteps: [
      "Standardize periodic restore verification tests for database backups.",
    ],
  },
  {
    slug: "business-context",
    category: "Business context",
    status: "Differentiator",
    title: "Business context behind the servers",
    summary: "Why knowing requirements, role-based access, and database migrations makes infrastructure decisions safer for real users.",
    videoSrc: "/videos/business-context.mp4",
    flow: ["Requirements", "4-role RBAC", "Excel to Postgres", "UAT verification"],
    metrics: [
      { value: "287", label: "Pages in LMS specification" },
      { value: "4", label: "Mapped RBAC user roles" },
      { value: "90+", label: "Functional scenarios" },
    ],
    stack: ["SRS", "UAT", "ERD", "PostgreSQL", "RBAC", "ERP and HCM"],
    role: "IT Officer and System Analyst",
    context: "Sanitized Coaching LMS specification and internal ERP/HCM modules (training, certificates, leave, overtime)",
    timeframe: "2025 to 2026",
    plainEnglish: [
      "Before configuring or deploying changes, I map who uses the feature, what role permissions apply, and which tables change.",
      "I authored a 287-page role-based LMS specification covering Public, Mentee, Coach, and Admin scenarios with UAT criteria.",
      "I also migrated conventional spreadsheet workflows into structured PostgreSQL tables for internal ERP and HCM tracking.",
    ],
    decisions: [
      "Redacted client names, signatures, and live data, showing only rewritten sanitized scenarios publicly.",
      "Use AI tools to speed up drafting while keeping architecture, RBAC, and QA review gates manual.",
    ],
    nextSteps: [
      "Build a small isolated leave-approval sandbox on demo.adindafz.my.id with fake data.",
    ],
  },
  {
    slug: "scheduled-workflows",
    category: "Tooling",
    status: "Supporting tooling",
    title: "Scheduled content workflows",
    summary: "A self-hosted six-stage n8n workflow maintained for daily content operations across web domains. Useful tooling, not my main focus.",
    videoSrc: "/videos/scheduled-workflows.mp4",
    flow: ["Sheets queue", "SERPER", "Keyword map", "Section writers", "SEO audit", "Google Docs"],
    metrics: [
      { value: "11", label: "Scheduled web domains" },
      { value: "6", label: "Modular workflow stages" },
    ],
    stack: ["n8n", "Google Sheets", "SERPER", "Google Search Console API"],
    role: "Workflow builder and maintainer",
    context: "Operational content pipeline (GreenSkill ID); architecture shown without credentials or internal prompts",
    timeframe: "2026",
    plainEnglish: [
      "A scheduled trigger reads queued topics from Google Sheets, gathers SERP context, drafts sections modularly, runs an audit check, and writes drafts to Google Docs.",
      "Self-hosting n8n keeps recurring daily runs on a fixed server cost rather than per-task SaaS pricing.",
      "I treat workflow automation as practical operational tooling alongside my main focus on infrastructure.",
    ],
    decisions: [
      "Split generation into modular sub-workflows (parser, batcher, writer, audit fixer) so failures are easy to isolate.",
      "Keep all tokens and API keys strictly in environment variables outside repositories.",
    ],
    nextSteps: [
      "Connect free Google Search Console API metrics for monthly keyword refreshes.",
    ],
  },
];

export const RUNBOOK_NOTES: RunbookNote[] = [
  {
    id: "ssh-copy-id-skip",
    date: "2026-12-26",
    category: "SSH",
    title: "Why ssh-copy-id skipped a new CI/CD deploy key",
    symptom: "Running ssh-copy-id -i ~/.ssh/gh_deploy_adindafz.pub printed WARNING: All keys were skipped because they already exist.",
    checked: "Tested isolated key auth with ssh -i ~/.ssh/gh_deploy_adindafz -o IdentitiesOnly=yes ubuntu@<host>.",
    cause: "Because ~/.ssh/config already authenticated using the primary key, ssh-copy-id assumed the new deploy key was already installed.",
    fix: "Appended the public key explicitly to ~/.ssh/authorized_keys and verified passwordless login with -o IdentitiesOnly=yes.",
    prevention: "Always verify newly created automation keys with IdentitiesOnly=yes before adding them to CI secrets.",
  },
  {
    id: "nginx-header-inheritance",
    date: "2026-12-26",
    category: "Nginx",
    title: "Preserving security headers across Nginx location blocks",
    symptom: "Adding Cache-Control inside location /_next/static/ silently dropped server-level HSTS and X-Content-Type-Options headers.",
    checked: "curl -s -I https://adindafz.my.id/ and verified response headers on static, API, and 404 routes.",
    cause: "Nginx drops all parent add_header directives whenever a child location defines its own add_header.",
    fix: "Moved server_tokens off and all 5 security headers (with always flag) into /etc/nginx/snippets/security-headers.conf and included it explicitly.",
    prevention: "Keep shared security headers in a single reusable Nginx snippet and verify headers with curl after every config change.",
  },
  {
    id: "backup-restore-drill",
    date: "2026-12-26",
    category: "Docker",
    title: "Verifying daily Uptime Kuma + Nginx backups with a restore drill",
    symptom: "Scheduled cron backups are risky if archive corruption or missing files go unnoticed until an outage.",
    checked: "sha256sum -c <archive>.sha256 && tar -xzf <archive> -C /tmp/restore-drill && ls -la /tmp/restore-drill.",
    cause: "Untested backups often miss SQLite WAL files or Nginx snippet dependencies.",
    fix: "Automated ~/infra/scripts/backup-infra.sh (docker cp + Nginx configs + SHA256 + 7-day retention) and verified clean extraction in /tmp/restore-drill.",
    prevention: "Treat SHA256 checksum verification and periodic restore drills as part of the backup setup itself.",
  },
  {
    id: "uptime-kuma-v2",
    date: "2026-12-25",
    category: "Docker",
    title: "Upgrading Uptime Kuma from deprecated v1 tag to v2",
    symptom: "Opening status.adindafz.my.id showed an outdated warning banner for Uptime Kuma 1.23.17.",
    checked: "docker compose ps && docker logs --tail 25 uptime_kuma",
    cause: "The louislam/uptime-kuma:1 tag is no longer maintained now that v2 is standard.",
    fix: "Brought down the empty initial stack with docker compose down -v, updated the image tag to louislam/uptime-kuma:2, and restarted.",
    prevention: "Pin explicit current major versions and verify release notes before first initialization.",
  },
  {
    id: "kuma-setup-next-disabled",
    date: "2026-12-25",
    category: "Troubleshooting",
    title: "Why the Uptime Kuma v2 setup Next button stayed disabled",
    symptom: "Clicking Next on /setup-database appeared to hang with no console or HTTP errors.",
    checked: "Inspected GET /setup-database-info and button DOM attributes (all requests returned 200 OK).",
    cause: "Uptime Kuma v2 leaves all three database radio options unselected by default, keeping the Next button disabled.",
    fix: "Selected SQLite (lightest fit for a 2 GB VPS) to enable the button and completed admin setup.",
    prevention: "Inspect client state and API payloads before assuming a reverse proxy or WebSocket outage.",
  },
  {
    id: "ssh-broken-pipe",
    date: "2026-12-25",
    category: "SSH",
    title: "Fixing SSH Broken Pipe disconnects on idle sessions",
    symptom: "MacBook SSH sessions dropped with Broken pipe after a few idle minutes.",
    checked: "Verified sshd stayed active on the VPS; disconnect originated from NAT idle timeout.",
    cause: "No client keepalive packets were sent during idle terminal sessions.",
    fix: "Added ServerAliveInterval 30, ServerAliveCountMax 6, and a dedicated Host adindafz block in ~/.ssh/config.",
    prevention: "Use dedicated SSH config entries with keepalive enabled for every remote host.",
  },
  {
    id: "nginx-websocket-proxy",
    date: "2026-12-13",
    category: "Nginx",
    title: "Proxying Uptime Kuma WebSockets cleanly behind Nginx HTTPS",
    symptom: "Status dashboard failed to stream live monitor updates when proxied without upgrade headers.",
    checked: "sudo nginx -t && tail -n 30 /var/log/nginx/error.log",
    cause: "Socket.IO requires HTTP/1.1 with Upgrade and Connection headers forwarded through Nginx.",
    fix: "Dedicated subdomain status.adindafz.my.id with proxy_http_version 1.1, Upgrade, Connection, and Let's Encrypt TLS.",
    prevention: "Use clean subdomains for WebSocket apps instead of fragile nested subpaths.",
  },
];

export const REPO_FILES = [
  {
    path: "infra/docker-compose.yml",
    why: "Runs Uptime Kuma v2 bound strictly to 127.0.0.1:3001 so only Nginx TLS can reach it.",
    code: `services:
  uptime-kuma:
    image: louislam/uptime-kuma:2
    container_name: uptime_kuma
    restart: unless-stopped
    ports:
      - "127.0.0.1:3001:3001"
    volumes:
      - uptime_kuma_data:/app/data

volumes:
  uptime_kuma_data:`,
  },
  {
    path: "nginx/adindafz.conf",
    why: "Serves the static portfolio from /var/www/adindafz and proxies WebSockets to Uptime Kuma.",
    code: `server {
    server_name adindafz.my.id;
    root /var/www/adindafz;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    location /api/status {
        proxy_pass http://127.0.0.1:3001/api/status-page/heartbeat/public;
    }
}

server {
    server_name status.adindafz.my.id;
    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}`,
  },
  {
    path: "ssh/99-hardening.conf",
    why: "Disables password and root SSH logins once ed25519 key login is verified.",
    code: `PasswordAuthentication no
PermitRootLogin no
PubkeyAuthentication yes`,
  },
  {
    path: "systemd/incident-radar.service",
    why: "Runs Incident Radar with least-privilege log/Docker read groups and a hard 128 MB memory cap.",
    code: `[Unit]
Description=Incident Radar — Lightweight Incident & Log Insight Dashboard
After=network.target docker.service

[Service]
Type=simple
User=ubuntu
Group=adm
SupplementaryGroups=docker
WorkingDirectory=/home/ubuntu/infra/incident-radar
EnvironmentFile=/home/ubuntu/infra/incident-radar/.env
ExecStart=/usr/bin/python3 /home/ubuntu/infra/incident-radar/app.py
Restart=always
RestartSec=5
MemoryMax=128M
CPUQuota=40%`,
  },
  {
    path: "scripts/backup-infra.sh",
    why: "Archives Uptime Kuma data and Nginx hardening configs daily with SHA256 checksums and 7-day retention.",
    code: `#!/usr/bin/env bash
set -euo pipefail
STAMP=$(date +"%Y-%m-%d_%H%M%S")
ARCHIVE="$HOME/backups/infra-$STAMP.tar.gz"
WORK_DIR=$(mktemp -d)
trap 'rm -rf "$WORK_DIR"' EXIT
docker cp uptime_kuma:/app/data "$WORK_DIR/uptime-kuma-data"
cp /etc/nginx/sites-available/adindafz "$WORK_DIR/"
tar -czf "$ARCHIVE" -C "$WORK_DIR" .
sha256sum "$ARCHIVE" > "$ARCHIVE.sha256"
find "$HOME/backups" -name "infra-*.tar.gz*" -mtime +7 -delete`,
  },
];

export const SANITIZED_SRS_SCENARIOS = [
  {
    id: "CP001",
    role: "Public / User",
    title: "Login and role-based dashboard redirect",
    pre: "User has an active account with an assigned RBAC role.",
    steps: [
      { user: "Submits email and password on the sign-in form.", system: "Validates input format and verifies hashed credentials." },
      { user: "Waits for session confirmation.", system: "Reads assigned role (Mentee, Coach, or Admin) and issues session cookie." },
      { user: "Lands on workspace.", system: "Redirects strictly to the matching role dashboard and blocks unauthorized routes." },
    ],
    post: "Authenticated session created with role-scoped access.",
    uat: "Given valid Coach credentials, when signing in, then user lands on /coach and /admin returns 403. Status: Pass.",
  },
  {
    id: "MN004",
    role: "Mentee",
    title: "Book a coaching session with quota validation",
    pre: "Mentee is signed in with at least one remaining session credit.",
    steps: [
      { user: "Selects an available coach time slot.", system: "Checks slot availability and verifies remaining session balance." },
      { user: "Confirms booking details.", system: "Locks the time slot, decrements credit inside a transaction, and writes a booking record." },
      { user: "Receives confirmation.", system: "Dispatches email notification to both Mentee and Coach." },
    ],
    post: "Slot reserved without double-booking; balance updated atomically.",
    uat: "Given 1 credit left, when two requests target the same slot, only one booking succeeds. Status: Pass.",
  },
  {
    id: "ADM012",
    role: "Admin",
    title: "Verify user action and record audit trail",
    pre: "Admin is authenticated and viewing pending operational requests.",
    steps: [
      { user: "Reviews submitted request details and clicks Approve.", system: "Checks admin permission and validates current status is Pending." },
      { user: "Confirms approval.", system: "Updates record status to Approved, stores actor ID and timestamp in audit logs." },
      { user: "Views updated queue.", system: "Refreshes list and sends status update notification to requester." },
    ],
    post: "Approval persisted with immutable audit record.",
    uat: "Given a pending request, when Admin approves, status updates and audit log records actor and timestamp. Status: Pass.",
  },
];

export interface CertificateItem {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url: string;
  type: "pdf" | "image";
}

export const CERTIFICATES: CertificateItem[] = [
  {
    name: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "MikroTik",
    date: "Apr 2025 (Valid 3 yrs)",
    credentialId: "2504NA1396",
    url: "/certificates/mikrotik-mtcna.pdf",
    type: "pdf",
  },
  {
    name: "HCIA-Cloud Computing V5.0 Course",
    issuer: "Huawei Talent Online",
    date: "Jun 2024",
    url: "/certificates/huawei-hcia-cloud-computing.png",
    type: "image",
  },
  {
    name: "Database Design & Database Programming with SQL (180 JP)",
    issuer: "Talent Scouting Academy · Digitalent Kominfo",
    date: "Sep 2024",
    credentialId: "2007340840-184/TSA/BLSDM.Kominfo/2024",
    url: "/certificates/tsa-kominfo-database-sql.pdf",
    type: "pdf",
  },
  {
    name: "IoT Fundamentals: IoT Security",
    issuer: "Cisco Networking Academy",
    date: "Jan 2024",
    url: "/certificates/cisco-iot-security.pdf",
    type: "pdf",
  },
  {
    name: "IoT Fundamentals: Connecting Things",
    issuer: "Cisco Networking Academy",
    date: "Nov 2023",
    url: "/certificates/cisco-connecting-things.pdf",
    type: "pdf",
  },
  {
    name: "Web-Based Public Administration System Award",
    issuer: "Kalurahan Salam, Gunungkidul",
    date: "2024",
    url: "/certificates/kalurahan-salam-web-system.pdf",
    type: "pdf",
  },
  {
    name: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    date: "Dec 2024",
    credentialId: "N9ZOYW62RPG5",
    url: "/certificates/dicoding-python.pdf",
    type: "pdf",
  },
  {
    name: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    date: "Dec 2024",
    credentialId: "1RXY25GMMXVM",
    url: "/certificates/dicoding-dasar-ai.pdf",
    type: "pdf",
  },
  {
    name: "Belajar Dasar Visualisasi Data",
    issuer: "Dicoding Indonesia",
    date: "Dec 2024",
    credentialId: "81P240YMYZOY",
    url: "/certificates/dicoding-visualisasi-data.pdf",
    type: "pdf",
  },
  {
    name: "Belajar Machine Learning untuk Pemula",
    issuer: "Dicoding Indonesia",
    date: "Jan 2025",
    credentialId: "N9ZO9DQ56XG5",
    url: "/certificates/dicoding-machine-learning.pdf",
    type: "pdf",
  },
];
