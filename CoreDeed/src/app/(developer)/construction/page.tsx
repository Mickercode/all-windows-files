import Link from "next/link";

export default function ConstructionPage() {
  return (
    <div className="p-6 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
        PRD §7.6 · Developer
      </p>
      <h1 className="mt-2 text-3xl font-bold text-neutral-900">
        Construction
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-neutral-600">
        Milestone timeline + site-update feed per project. Lands in the next
        session.
      </p>
      <Link
        href="/construction/new"
        className="mt-6 inline-flex items-center rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover transition-colors"
      >
        + Weekly site update
      </Link>
    </div>
  );
}
