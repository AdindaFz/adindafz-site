import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-[#07142b] text-[#f8fafc]">
      <div className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
        <p className="font-mono text-sm text-[#60a5fa]">GET /unknown 404 Not Found</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
          This page is not being served.
        </h1>
        <p className="mt-3 max-w-[52ch] text-base text-[#94a3b8]">
          Nginx looked for this route, but found nothing here.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block bg-white px-5 py-3 font-mono text-sm font-medium text-[#07142b] transition-colors duration-150 hover:bg-[#60a5fa]"
        >
          Return home ↗
        </Link>
      </div>
    </section>
  );
}
