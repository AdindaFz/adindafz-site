import Link from "next/link";
import { notFound } from "next/navigation";
import { WORK_ITEMS } from "@/data/portfolio";
import { RepoExplorer } from "@/components/RepoExplorer";
import { SrsExplorer } from "@/components/SrsExplorer";

export function generateStaticParams() {
  return WORK_ITEMS.map((item) => ({ slug: item.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = WORK_ITEMS.find((w) => w.slug === slug);
  if (!item) notFound();

  const currentIndex = WORK_ITEMS.findIndex((w) => w.slug === slug);
  const nextItem = WORK_ITEMS[(currentIndex + 1) % WORK_ITEMS.length];

  return (
    <article className="bg-white text-[#0b1220]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[38%_62%]">
        {/* Left 38% Sticky Context Rail */}
        <aside className="border-b border-[#d8dee9] bg-[#f7f8fa] px-6 py-12 lg:border-r lg:border-b-0 lg:px-12 lg:py-16">
          <div className="lg:sticky lg:top-28">
            <Link
              href="/#work"
              className="font-mono text-sm font-medium text-[#2563eb] transition-colors duration-150 hover:text-[#07142b]"
            >
              ← Back to selected work
            </Link>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#07142b]">
              {item.title}
            </h1>

            <p className="mt-4 text-base text-[#52607a]">{item.summary}</p>

            {item.liveUrl && (
              <div className="mt-6">
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#2563eb] px-4 py-2.5 font-mono text-sm font-medium text-white transition-colors duration-150 hover:bg-[#07142b]"
                >
                  {item.liveLabel ?? "Open live ↗"}
                </a>
              </div>
            )}

            <dl className="mt-8 space-y-4 border-t border-[#d8dee9] pt-6 font-mono text-sm">
              <div>
                <dt className="text-[#52607a]">Category and status</dt>
                <dd className="mt-0.5 font-medium text-[#0b1220]">
                  {item.category} · {item.status}
                </dd>
              </div>
              <div>
                <dt className="text-[#52607a]">Role</dt>
                <dd className="mt-0.5 font-medium text-[#0b1220]">{item.role}</dd>
              </div>
              <div>
                <dt className="text-[#52607a]">Context</dt>
                <dd className="mt-0.5 font-medium text-[#0b1220]">{item.context}</dd>
              </div>
              <div>
                <dt className="text-[#52607a]">Timeframe</dt>
                <dd className="mt-0.5 font-medium text-[#0b1220]">{item.timeframe}</dd>
              </div>
              <div>
                <dt className="text-[#52607a]">Stack</dt>
                <dd className="mt-0.5 font-medium text-[#0b1220]">{item.stack.join(" · ")}</dd>
              </div>
            </dl>
          </div>
        </aside>

        {/* Right 62% Visual & Technical Walkthrough */}
        <div className="px-6 py-12 lg:px-12 lg:py-16">
          {/* Architecture Flow */}
          <section className="border-b border-[#d8dee9] pb-12">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-[#07142b]">
              System flow
            </h2>
            <div className="mt-5 border border-[#1e355e] bg-[#07142b] p-6">
              <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
                {item.flow.map((node, idx) => (
                  <div key={node} className="flex items-center gap-3">
                    <span className="border border-[#2563eb] bg-[#0a0d14] px-3.5 py-2 text-[#f8fafc]">
                      {node}
                    </span>
                    {idx < item.flow.length - 1 && (
                      <span className="text-[#60a5fa]" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {item.metrics.map((m) => (
                <div key={m.label} className="border-t border-[#d8dee9] pt-4">
                  <p className="font-mono text-2xl font-semibold text-[#07142b] tabular-nums">
                    {m.value}
                  </p>
                  <p className="mt-1 font-mono text-sm text-[#52607a]">{m.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Plain English Summary */}
          <section className="border-b border-[#d8dee9] py-12">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-[#07142b]">
              In plain English
            </h2>
            <ul className="mt-5 space-y-3 text-base text-[#0b1220]">
              {item.plainEnglish.map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="font-mono text-[#2563eb]" aria-hidden="true">
                    +
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Key Technical Decisions */}
          <section className="border-b border-[#d8dee9] py-12">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-[#07142b]">
              Technical decisions
            </h2>
            <ul className="mt-5 space-y-3 text-base text-[#0b1220]">
              {item.decisions.map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="font-mono text-[#2563eb]" aria-hidden="true">
                    →
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Interactive Component per Project */}
          {item.slug === "vps-blueprint" && (
            <section className="border-b border-[#d8dee9] py-12">
              <h2 className="text-[1.75rem] font-bold tracking-tight text-[#07142b]">
                Configuration explorer
              </h2>
              <p className="mt-2 mb-6 text-base text-[#52607a]">
                Select any sanitized infrastructure file to inspect how services stay isolated behind Nginx.
              </p>
              <RepoExplorer />
            </section>
          )}

          {item.slug === "business-context" && (
            <section className="border-b border-[#d8dee9] py-12">
              <h2 className="text-[1.75rem] font-bold tracking-tight text-[#07142b]">
                Sanitized SRS and UAT explorer
              </h2>
              <p className="mt-2 mb-6 text-base text-[#52607a]">
                Three rewritten scenarios from a 287-page role-based Coaching LMS specification (client names and live data removed).
              </p>
              <SrsExplorer />
            </section>
          )}

          {/* Problems Hit */}
          {item.problems && item.problems.length > 0 && (
            <section className="border-b border-[#d8dee9] py-12">
              <h2 className="text-[1.75rem] font-bold tracking-tight text-[#07142b]">
                Problems hit and solved
              </h2>
              <div className="mt-5 divide-y divide-[#d8dee9] border-y border-[#d8dee9]">
                {item.problems.map((p) => (
                  <div key={p.title} className="py-5">
                    <h3 className="font-mono text-base font-semibold text-[#07142b]">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-base text-[#52607a]">{p.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Next Steps */}
          <section className="py-12">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-[#07142b]">
              What I would improve next
            </h2>
            <ul className="mt-5 space-y-2.5 text-base text-[#0b1220]">
              {item.nextSteps.map((step) => (
                <li key={step} className="flex gap-3">
                  <span className="font-mono text-[#52607a]" aria-hidden="true">
                    →
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 border-t border-[#d8dee9] pt-8">
              <Link
                href={`/work/${nextItem.slug}/`}
                className="font-mono text-base font-semibold text-[#07142b] transition-colors duration-150 hover:text-[#2563eb]"
              >
                Next case study: {nextItem.title} ↗
              </Link>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
