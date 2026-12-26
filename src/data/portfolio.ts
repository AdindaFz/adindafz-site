export interface WorkItem {
  slug: string;
  category: "Infrastructure" | "Business context" | "Tooling";
  status: string;
  title: string;
  summary: string;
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
    output: "4 real troubleshooting notes documented and searchable",
    note: "Published openly in /notes as an operational log.",
  },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    slug: "vps-blueprint",
    category: "Infrastructure",
    status: "Live",
    title: "Self-hosted VPS blueprint",
    summary: "An Ubuntu 24.04 server hardened from scratch with SSH keys, UFW, Fail2ban, swap, Docker, Nginx HTTPS, and public monitoring.",
    flow: ["SumoPod DNS", "UFW (22, 80, 443)", "Nginx TLS", "Static site + Kuma :3001"],
    metrics: [
      { value: "1", label: "Self-managed VPS (2 GB RAM)" },
      { value: "3", label: "Open firewall ports" },
      { value: "2 GB", label: "Configured swap" },
    ],
    stack: ["Ubuntu 24.04", "Nginx", "Docker Compose", "UFW", "Fail2ban", "Let's Encrypt", "Uptime Kuma v2"],
    role: "Solo setup and operations",
    context: "Personal VPS hosting adindafz.my.id and status.adindafz.my.id",
    timeframe: "Dec 2026",
    plainEnglish: [
      "Visitors only reach Nginx over HTTPS; Uptime Kuma stays bound to localhost (127.0.0.1).",
      "Password and root SSH logins are disabled; access uses a dedicated ed25519 key.",
      "Static Next.js output served by Nginx keeps memory usage low on a 2 GB server.",
    ],
    decisions: [
      "Chose Docker Compose over Kubernetes because a single 2 GB VPS does not need cluster overhead.",
      "Bound Uptime Kuma strictly to 127.0.0.1:3001 so Docker cannot bypass UFW rules.",
      "Served this portfolio as a static Nginx export instead of keeping a persistent Node server in RAM.",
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
      "Automate static deployment via GitHub Actions with rsync and post-deploy health checks.",
      "Run and document a scheduled database backup restore drill into an isolated container.",
      "Connect Uptime Kuma downtime alerts to Telegram.",
    ],
  },
  {
    slug: "incident-notes",
    category: "Infrastructure",
    status: "Live · Log-first plan in progress",
    title: "Incident notes and log-first ops",
    summary: "Real server troubleshooting runbooks and a lean log-first monitoring approach sized for small self-hosted VPS teams.",
    flow: ["Nginx and Docker logs", "Rule check", "Runbook", "Verified fix"],
    metrics: [
      { value: "4", label: "Documented real fixes" },
      { value: "0", label: "Heavy ITSM agents required" },
    ],
    stack: ["Nginx Logs", "Docker Logs", "UFW", "Bash", "Uptime Kuma"],
    role: "Operations and documentation",
    context: "Personal lab and VPS troubleshooting archive",
    timeframe: "Ongoing",
    plainEnglish: [
      "Enterprise ITSM tools like Ivanti are built for large multi-division ticket queues, which is heavy for one or two servers.",
      "A log-first approach inspects Nginx 5xx spikes and container health directly so failures surface early.",
      "Every resolved issue is written down with symptom, command checked, root cause, fix, and prevention.",
    ],
    decisions: [
      "Start with deterministic regex and threshold checks before involving any LLM summarization.",
      "Keep automatic remediation strictly scoped to safe container restarts; config changes stay human-reviewed.",
    ],
    nextSteps: [
      "Write a lightweight hourly Nginx 5xx summary script as the first step of Incident Radar.",
      "Publish two new operational notes each month.",
    ],
  },
  {
    slug: "erp-lms-infra",
    category: "Infrastructure",
    status: "Production",
    title: "ERP and LMS server infrastructure",
    summary: "Production Linux, Nginx, Cloudflare, PostgreSQL, and AWS SES infrastructure supporting internal operations and monthly learners.",
    flow: ["Cloudflare", "Nginx reverse proxy", "Next.js", "PostgreSQL + AWS SES"],
    metrics: [
      { value: "5", label: "Internal ERP users" },
      { value: "~500", label: "Monthly platform learners" },
    ],
    stack: ["Ubuntu", "Cloudflare", "Nginx", "Next.js", "PostgreSQL", "AWS SES"],
    role: "IT Officer",
    context: "Sanitized overview of production workplace architecture (no private domains or IPs)",
    timeframe: "2025 to present",
    plainEnglish: [
      "Cloudflare sits in front of the origin server to cache static assets and shield the server IP.",
      "Nginx handles reverse proxying and HTTPS to the web apps, while PostgreSQL stays off the public internet.",
      "Transactional notifications and certificates send through AWS SES.",
    ],
    decisions: [
      "Kept database access private to the application layer instead of exposing PostgreSQL externally.",
      "Maintained clear separation between staging keys and personal VPS credentials.",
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
    path: "scripts/backup-db.sh",
    why: "Creates compressed daily PostgreSQL backups and prunes archives older than 7 days.",
    code: `#!/usr/bin/env bash
set -euo pipefail
STAMP=$(date +%Y%m%d-%H%M)
mkdir -p /var/backups/postgres
docker exec postgres pg_dumpall -U postgres | gzip > "/var/backups/postgres/db-\${STAMP}.sql.gz"
find /var/backups/postgres -name "*.sql.gz" -mtime +7 -delete`,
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

export const CERTIFICATES = [
  { name: "MikroTik Certified Network Associate (MTCNA)", issuer: "MikroTik", url: "https://drive.google.com/drive/folders/1pcaoyoTP7hsu1EMnOjup-qNBk8Gw4GbU" },
  { name: "Database Design & Database Programming with SQL", issuer: "Digitalent TSA / Oracle", url: "https://drive.google.com/file/d/1vPPMUAaIx9zcc5c_tMtSH9539WVorEbL/view" },
  { name: "Introduction to IoT Security & Connecting Things", issuer: "Cisco Networking Academy", url: "https://drive.google.com/drive/folders/1pcaoyoTP7hsu1EMnOjup-qNBk8Gw4GbU" },
  { name: "Web, JavaScript & Backend Fundamentals (4 Certificates)", issuer: "Dicoding Indonesia", url: "https://drive.google.com/drive/folders/1pcaoyoTP7hsu1EMnOjup-qNBk8Gw4GbU" },
];
