import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForms } from "@/components/auth/LoginForms";

export default function LoginPage() {
  return (
    <AuthShell
      leftTitle="Every unit. Every payment. Every buyer. One place."
      leftSubtitle="CoreDeed gives Nigerian property developers one real-time view of their off-plan sales — from deposit to handover."
      leftBullets={[
        "Live unit inventory across every project",
        "Receipts, milestones, and photos buyers can see anytime",
        "Multi-tenant, NDPR-compliant, built for Lagos",
      ]}
    >
      <Suspense fallback={<LoginFallback />}>
        <LoginForms />
      </Suspense>
    </AuthShell>
  );
}

function LoginFallback() {
  return (
    <div>
      <div className="h-3 w-16 rounded bg-neutral-200 animate-pulse" />
      <div className="mt-3 h-8 w-48 rounded bg-neutral-200 animate-pulse" />
      <div className="mt-3 h-4 w-64 rounded bg-neutral-200 animate-pulse" />
      <div className="mt-8 h-10 w-full rounded bg-neutral-100 animate-pulse" />
      <div className="mt-6 space-y-3">
        <div className="h-10 rounded bg-neutral-100 animate-pulse" />
        <div className="h-10 rounded bg-neutral-100 animate-pulse" />
        <div className="h-10 rounded bg-neutral-100 animate-pulse" />
      </div>
    </div>
  );
}
