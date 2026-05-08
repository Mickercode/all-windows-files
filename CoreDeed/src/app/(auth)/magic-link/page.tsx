import Link from "next/link";
import { Mail } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";

export default function MagicLinkPage() {
  return (
    <AuthShell
      leftTitle="Your email is your key."
      leftSubtitle="No passwords to remember. Click the link from your inbox on the device you want to sign in with."
      leftBullets={[
        "Link expires in 15 minutes",
        "Works on desktop and mobile",
        "Nothing to download",
      ]}
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
          Magic link
        </p>
        <h1 className="mt-2 text-3xl font-bold text-neutral-900">
          Check your inbox
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          If you requested a sign-in link, it&apos;s on its way. Open it on
          this device to continue — the link only works once.
        </p>

        <div className="mt-6 flex items-start gap-3 rounded-md border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
          <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-neutral-500" />
          <div>
            Didn&apos;t get anything? Check spam, or{" "}
            <Link
              href="/login"
              className="font-medium text-primary hover:underline"
            >
              request a new link
            </Link>
            .
          </div>
        </div>

        <Link
          href="/login"
          className="mt-8 inline-block text-sm font-medium text-primary hover:underline"
        >
          ← Back to sign in
        </Link>
      </div>
    </AuthShell>
  );
}
