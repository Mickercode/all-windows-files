export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="p-6 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
        PRD §8.3 · Developer · Project
      </p>
      <h1 className="mt-2 text-3xl font-bold text-neutral-900">
        Project <span className="font-mono text-neutral-500">#{id}</span>
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-neutral-600">
        Tabs: Overview / Units / Buyers / Construction / Documents / Reports.
        Lands in the next session.
      </p>
    </div>
  );
}
