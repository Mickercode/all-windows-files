export default async function BuyerProgressPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
        PRD §8.13 · Buyer · Construction
      </p>
      <h1 className="mt-2 text-2xl font-bold text-neutral-900">
        Progress — Unit{" "}
        <span className="font-mono text-neutral-500">#{id}</span>
      </h1>
      <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
        Milestone tracker bar, weekly photo feed with developer notes, timeline
        of status changes and delay reasons. Lands in the next session.
      </p>
    </div>
  );
}
