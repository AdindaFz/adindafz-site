import { LiveStatusPanel } from "@/components/LiveStatusPanel";
import { RepoExplorer } from "@/components/RepoExplorer";

export default function LivePage() {
  return (
    <div className="bg-[#07142b] text-[#f8fafc]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[38%_62%]">
        <div className="border-b border-[#1e355e] px-6 py-14 lg:border-r lg:border-b-0 lg:px-12 lg:py-20">
          <h1 className="text-4xl font-bold tracking-tight text-white">
            How this site runs
          </h1>
          <p className="mt-4 text-base text-[#94a3b8]">
            This portfolio is hosted on a personal Ubuntu 24.04 VPS rather than a managed hosting platform, monitored publicly with Uptime Kuma v2.
          </p>

          <dl className="mt-8 space-y-4 border-t border-[#1e355e] pt-6 font-mono text-sm">
            <div>
              <dt className="text-[#94a3b8]">Server spec</dt>
              <dd className="mt-0.5 text-white">2 vCPU · 2 GB RAM · 2 GB Swap · 40 GB SSD</dd>
            </div>
            <div>
              <dt className="text-[#94a3b8]">Operating system</dt>
              <dd className="mt-0.5 text-white">Ubuntu 24.04.4 LTS</dd>
            </div>
            <div>
              <dt className="text-[#94a3b8]">Web server and TLS</dt>
              <dd className="mt-0.5 text-white">Nginx reverse proxy · Let&apos;s Encrypt</dd>
            </div>
            <div>
              <dt className="text-[#94a3b8]">DNS</dt>
              <dd className="mt-0.5 text-white">SumoPod (A records for root and status)</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-12 px-6 py-14 lg:px-12 lg:py-20">
          <section>
            <h2 className="text-[1.75rem] font-bold tracking-tight text-white">
              Live status
            </h2>
            <div className="mt-5">
              <LiveStatusPanel />
            </div>
          </section>

          <section>
            <h2 className="text-[1.75rem] font-bold tracking-tight text-white">
              Infrastructure configuration
            </h2>
            <div className="mt-5">
              <RepoExplorer />
            </div>
          </section>

          <section className="border-t border-[#1e355e] pt-8">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-white">
              Recent changelog
            </h2>
            <ul className="mt-4 space-y-3 font-mono text-sm text-[#cbd5e1]">
              <li>2026-12-26 · Launched Incident Radar (/radar/): zero-dependency Python + SQLite log &amp; Docker incident dashboard with Telegram alerting.</li>
              <li>2026-12-26 · Automated daily SHA256 backups + restore drill (cron) and connected Uptime Kuma v2 alerts to Telegram.</li>
              <li>2026-12-26 · Hardened Nginx with reusable security headers snippet, HTTP 429 rate limiting, custom 404.html, and live /api/status proxy.</li>
              <li>2026-12-26 · Built static Next.js portfolio with Swiss Dark Blue layout and scroll-linked Ops Loop.</li>
              <li>2026-12-25 · Hardened Ubuntu 24.04 VPS (ed25519 SSH, UFW, Fail2ban, swap), Nginx TLS, and Uptime Kuma v2.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
