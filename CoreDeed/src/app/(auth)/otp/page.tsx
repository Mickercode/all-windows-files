import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { OtpForm } from "@/components/auth/OtpForm";

export default function OtpPage() {
  return (
    <AuthShell
      leftTitle="Secure verification."
      leftSubtitle="Our SMS codes are sent via Termii and expire in 10 minutes. We'll never ask for your code over the phone or email."
      leftBullets={[
        "One-time 6-digit codes",
        "Nigerian-network native",
        "NDPR-compliant logging",
      ]}
    >
      <Suspense fallback={<OtpFallback />}>
        <OtpForm />
      </Suspense>
    </AuthShell>
  );
}

function OtpFallback() {
  return (
    <div>
      <div className="h-3 w-20 rounded bg-neutral-200 animate-pulse" />
      <div className="mt-3 h-8 w-40 rounded bg-neutral-200 animate-pulse" />
      <div className="mt-3 h-4 w-56 rounded bg-neutral-200 animate-pulse" />
      <div className="mt-8 flex gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-12 w-12 rounded bg-neutral-100 animate-pulse"
          />
        ))}
      </div>
      <div className="mt-6 h-10 w-full rounded bg-neutral-100 animate-pulse" />
    </div>
  );
}
