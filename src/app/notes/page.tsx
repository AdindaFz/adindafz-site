import { RunbookAccordion } from "@/components/RunbookAccordion";

export default function NotesPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1440px] border-b border-[#d8dee9] bg-[#f7f8fa] px-6 py-12 lg:px-12">
        <h1 className="text-4xl font-bold tracking-tight text-[#07142b]">
          Operational notes and runbooks
        </h1>
        <p className="mt-3 max-w-[60ch] text-base text-[#52607a]">
          Short, honest records of server configuration, troubleshooting, and infrastructure learning written as I operate adindafz.my.id.
        </p>
      </div>
      <RunbookAccordion showAllLink={false} />
    </div>
  );
}
