export default async function BuyerDocumentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
        PRD §8.15 · Buyer · Documents
      </p>
      <h1 className="mt-2 text-2xl font-bold text-neutral-900">
        Documents — Unit{" "}
        <span className="font-mono text-neutral-500">#{id}</span>
      </h1>
      <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
        Clean list grouped by category (Agreements · Receipts · Approvals ·
        Floor plans). Lands in the next session.
      </p>
    </div>
  );
}
