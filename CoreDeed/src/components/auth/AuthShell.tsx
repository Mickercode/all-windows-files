import Link from "next/link";
import { Check } from "lucide-react";

export interface AuthShellProps {
  /** Eyebrow label on the navy panel (small uppercase). */
  leftEyebrow?: string;
  /** Large pull-quote or title rendered centered on the navy panel. */
  leftTitle: string;
  /** Optional supporting paragraph under the title. */
  leftSubtitle?: string;
  /** Optional list of trust/reassurance bullets rendered with check icons. */
  leftBullets?: string[];
  /** Right-panel content (form, success state, etc.) */
  children: React.ReactNode;
}

export function AuthShell({
  leftEyebrow = "CoreDeed",
  leftTitle,
  leftSubtitle,
  leftBullets,
  children,
}: AuthShellProps) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-neutral-50">
      <aside className="hidden lg:flex flex-col justify-between bg-navy text-white p-10 xl:p-14 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)",
            backgroundSize: "24px 24px, 24px 24px",
          }}
        />

        <Link
          href="/"
          className="relative flex items-center gap-2.5 text-base font-semibold tracking-tight"
        >
          <div className="h-7 w-7 rounded bg-blue" aria-hidden />
          <span>{leftEyebrow}</span>
        </Link>

        <div className="relative max-w-md">
          <p className="text-3xl font-semibold leading-tight tracking-tight">
            &ldquo;{leftTitle}&rdquo;
          </p>
          {leftSubtitle && (
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              {leftSubtitle}
            </p>
          )}
        </div>

        {leftBullets && leftBullets.length > 0 ? (
          <ul className="relative space-y-3 text-sm text-white/80">
            {leftBullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue/20 ring-1 ring-blue/40">
                  <Check className="h-3 w-3 text-blue-200" aria-hidden />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div />
        )}
      </aside>

      <main className="flex items-center justify-center px-6 py-12 sm:px-10 bg-white">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </div>
  );
}
