export default async function BuyerUnitOverviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
        PRD §8.11 · Buyer · Unit overview
      </p>
      <h1 className="mt-2 text-2xl font-bold text-neutral-900">
        Unit <span className="font-mono text-neutral-500">#{id}</span>
      </h1>
      <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
        Specs, floor plan, construction status, handover countdown, total paid
        vs list price progress bar. Lands in the next session.
      </p>
    </div>
  );
}
