export default function MessagesPage() {
  return (
    <div className="p-6 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
        PRD §8.8 · Developer · Ticket inbox
      </p>
      <h1 className="mt-2 text-3xl font-bold text-neutral-900">Messages</h1>
      <p className="mt-2 max-w-2xl text-sm text-neutral-600">
        Two-pane ticket inbox sorted by SLA risk (red / amber / normal).
        Rich-text reply, internal-note toggle, canned responses. Lands in the
        next session.
      </p>
    </div>
  );
}
