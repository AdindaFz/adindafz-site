import { CERTIFICATES } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <div className="bg-white text-[#0b1220]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[38%_62%]">
        <div className="border-b border-[#d8dee9] bg-[#f7f8fa] px-6 py-14 lg:border-r lg:border-b-0 lg:px-12 lg:py-20">
          <h1 className="text-4xl font-bold tracking-tight text-[#07142b]">
            Adinda Fahmawati Jais
          </h1>
          <p className="mt-3 font-mono text-sm text-[#52607a]">
            IT Officer · Focused on Infrastructure and DevOps
          </p>
          <p className="mt-2 font-mono text-sm text-[#52607a]">
            Yogyakarta, Indonesia (Flexible for remote or relocation)
          </p>

          <a
            href="/Adinda_Fahmawati_Jais_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block bg-[#07142b] px-5 py-3 font-mono text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563eb]"
          >
            Download ATS Resume (PDF) ↗
          </a>
        </div>

        <div className="space-y-12 px-6 py-14 lg:px-12 lg:py-20">
          <section className="border-b border-[#d8dee9] pb-10">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-[#07142b]">
              Background
            </h2>
            <p className="mt-4 max-w-[62ch] text-base text-[#0b1220]">
              I am an IT Officer who enjoys the server side of engineering. At work I look after the Linux infrastructure behind our internal ERP and learning platform using Ubuntu, Nginx, Cloudflare, PostgreSQL, and AWS SES.
            </p>
            <p className="mt-4 max-w-[62ch] text-base text-[#0b1220]">
              Because I have also written software requirements and worked on web applications, I tend to think about the users, roles, and data a server supports rather than treating infrastructure in isolation. Outside work, I run my own VPS with Docker, HTTPS, and public monitoring, and document what I learn.
            </p>
          </section>

          <section className="border-b border-[#d8dee9] pb-10">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-[#07142b]">
              Certifications
            </h2>
            <ul className="mt-5 divide-y divide-[#d8dee9] border-y border-[#d8dee9]">
              {CERTIFICATES.map((cert) => (
                <li key={cert.name} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div>
                    <p className="text-base font-semibold text-[#0b1220]">{cert.name}</p>
                    <p className="font-mono text-sm text-[#52607a]">{cert.issuer}</p>
                  </div>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm font-medium text-[#2563eb] underline underline-offset-4 transition-colors duration-150 hover:text-[#07142b]"
                  >
                    View certificate ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-b border-[#d8dee9] pb-10">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-[#07142b]">
              Education and publication
            </h2>
            <p className="mt-4 text-base text-[#0b1220]">
              Bachelor graduate (August 2026). Undergraduate thesis on multi-objective task scheduling in heterogeneous edge computing (energy and latency optimization).{" "}
              <a
                href="https://garuda.kemdiktisaintek.go.id/documents/detail/6348773"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm font-medium text-[#2563eb] underline underline-offset-4"
              >
                Garuda Journal ↗
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-[1.75rem] font-bold tracking-tight text-[#07142b]">
              Currently practicing
            </h2>
            <ul className="mt-4 space-y-2.5 text-base text-[#0b1220]">
              <li>Automated static deployment with GitHub Actions, rsync, and post-deploy health checks.</li>
              <li>Database backup restore drills into isolated Docker containers.</li>
              <li>Lightweight Nginx 5xx hourly log summarization and Telegram alerting.</li>
              <li>Foundational single-node Kubernetes (k3s) lab notes without claiming production experience.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
