export default async function UnitDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="p-6 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
        PRD §8.4 · Developer · Unit
      </p>
      <h1 className="mt-2 text-3xl font-bold text-neutral-900">
        Unit <span className="font-mono text-neutral-500">#{id}</span>
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-neutral-600">
        Split view: left info card, right tabs (Buyer / Payments / Messages /
        Documents / History). Lands in the next session.
      </p>
    </div>
  );
}
