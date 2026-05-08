export default async function BuyerPaymentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
        PRD §8.12 · Buyer · Payments
      </p>
      <h1 className="mt-2 text-2xl font-bold text-neutral-900">
        Payments — Unit{" "}
        <span className="font-mono text-neutral-500">#{id}</span>
      </h1>
      <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
        Next payment card, installment timeline, receipt downloads, Paystack /
        Flutterwave in-page pay modal. Lands in the next session.
      </p>
    </div>
  );
}
