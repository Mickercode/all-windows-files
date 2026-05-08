import { Bell, Search } from "lucide-react";

export function DeveloperTopBar() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-6">
      <div className="flex items-center gap-3 text-sm text-neutral-500">
        <Search className="h-4 w-4" aria-hidden />
        <span className="text-neutral-400">
          Search units, buyers, projects…
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
          Prototype · no backend
        </span>
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-md p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
        >
          <Bell className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
