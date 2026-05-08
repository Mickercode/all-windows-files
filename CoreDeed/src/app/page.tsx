import Link from "next/link";
import {
  ArrowRight,
  Check,
  Banknote,
  Phone,
  ScrollText,
  ShieldCheck,
  MessageCircle,
  Globe,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Hero />
        <ProblemSection />
        <ProductSection />
        <NigerianNativeSection />
        <DemoSection />
        <CTASection />
      </main>
      <SiteFooter />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Header
// ─────────────────────────────────────────────────────────────

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-neutral-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded bg-navy">
            <span className="h-2.5 w-2.5 rounded-sm bg-blue" aria-hidden />
          </span>
          <span className="text-base font-semibold tracking-tight text-neutral-900">
            CoreDeed
          </span>
        </Link>

        <nav
          className="hidden md:flex items-center gap-8 text-sm text-neutral-600"
          aria-label="Primary"
        >
          <a href="#problem" className="hover:text-neutral-900 transition-colors">
            The problem
          </a>
          <a href="#product" className="hover:text-neutral-900 transition-colors">
            Product
          </a>
          <a href="#nigerian" className="hover:text-neutral-900 transition-colors">
            Built for Nigeria
          </a>
          <a href="#demo" className="hover:text-neutral-900 transition-colors">
            Prototype
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:inline-block text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors"
          >
            Sign in
          </Link>
          <a
            href="mailto:hello@handelcores.com?subject=CoreDeed%20demo"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover transition-colors"
          >
            Book a demo
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}

// ─────────────────────────────────────────────────────────────
// Hero
// ─────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, var(--navy) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-blue">
            By Handel Cores · For Nigerian property developers
          </p>
          <h1 className="mt-5 text-4xl sm:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.05]">
            Every unit. Every payment.
            <br />
            Every buyer. <span className="text-blue">One place.</span>
          </h1>
          <p className="mt-6 text-lg text-neutral-600 leading-relaxed max-w-2xl">
            The operations dashboard and branded buyer portal that replace
            WhatsApp groups and Excel trackers for off-plan residential sales —
            from deposit to handover.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="mailto:hello@handelcores.com?subject=CoreDeed%20demo"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
            >
              Book a demo
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="#demo"
              className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:text-blue transition-colors"
            >
              See the prototype →
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-500">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" /> Multi-tenant by
              design
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" /> NDPR compliant
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" /> Paystack +
              Flutterwave native
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Problem
// ─────────────────────────────────────────────────────────────

function ProblemSection() {
  return (
    <section id="problem" className="border-y border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
            The problem
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
            During the 12–24 month off-plan window, communication collapses.
          </h2>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            Nigerian developers sell off-plan, then manage dozens to hundreds of
            buyers across multiple projects through WhatsApp groups, Excel
            trackers, and email chains. When delays happen, the system breaks.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          <ProblemCard
            number="01"
            title="Buyer communication collapses"
            body="Industry research ranks poor communication as the 2nd-largest cause of Nigerian construction disputes."
            pullquote="The flat above mine is leaking into my flat and has been for over a year. All messages and calls ignored."
            source="Google review, Lagos developer"
          />
          <ProblemCard
            number="02"
            title="Refund chaos at scale"
            body="Sujimoto Group's CEO publicly admitted refunding off-takers hundreds of millions of naira when delays cascade."
            pullquote="Had to refund off-takers' money, in hundreds of millions of Naira."
            source="Sijibomi Ogundele on X, April 2018"
          />
          <ProblemCard
            number="03"
            title="No unified view"
            body="Founders run 3–5 concurrent projects with 30–250 buyers per project on spreadsheets. They can't answer 'what's our cash position?' without asking three staff members."
          />
        </div>
      </div>
    </section>
  );
}

function ProblemCard({
  number,
  title,
  body,
  pullquote,
  source,
}: {
  number: string;
  title: string;
  body: string;
  pullquote?: string;
  source?: string;
}) {
  return (
    <article className="rounded-lg border border-neutral-200 bg-white p-6">
      <div className="flex items-center gap-3">
        <span className="font-mono tabular-nums text-sm text-neutral-400">
          {number}
        </span>
        <h3 className="text-base font-semibold text-neutral-900">{title}</h3>
      </div>
      <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{body}</p>
      {pullquote && (
        <blockquote className="mt-5 border-l-2 border-neutral-300 pl-4 text-sm italic text-neutral-500">
          &ldquo;{pullquote}&rdquo;
          {source && (
            <cite className="mt-2 block not-italic text-xs text-neutral-400">
              — {source}
            </cite>
          )}
        </blockquote>
      )}
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
// Product (two-sided value prop)
// ─────────────────────────────────────────────────────────────

function ProductSection() {
  return (
    <section id="product">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
            Product
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
            Two surfaces. One real-time source of truth.
          </h2>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            A dense operations dashboard for your sales, accounts, and site
            teams. A calm, mobile-first portal for every buyer — branded as
            you, not us.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          <ProductCard
            variant="developer"
            eyebrow="For your team"
            title="Operations dashboard"
            body="30-second overview of every project. Unit inventory, cash collected, arrears, open tickets — all in one place."
            features={[
              "Morning dashboard with inventory + collections",
              "Kanban buyer pipeline from lead to handover",
              "SLA-governed ticket inbox replacing WhatsApp",
              "Collections with Paystack + bank-transfer proof",
              "Construction updates with milestone tracking",
              "Full audit log per unit, usable in disputes",
            ]}
            cta="Preview the developer dashboard"
            href="/dashboard"
          />
          <ProductCard
            variant="buyer"
            eyebrow="For your buyers"
            title="Branded buyer portal"
            body="Your colours, your logo. Buyers log into your portal — not ours. Diaspora-ready with USD and international cards."
            features={[
              "Live construction photos and milestone tracker",
              "Installment schedule and one-tap payment",
              "Document vault with C of O status",
              "Direct message thread tied to their unit",
              "Email + SMS notifications (WhatsApp in Phase 2)",
              "Works on a ₦50,000 Android on slow 3G",
            ]}
            cta="Preview the buyer portal"
            href="/my"
          />
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  variant,
  eyebrow,
  title,
  body,
  features,
  cta,
  href,
}: {
  variant: "developer" | "buyer";
  eyebrow: string;
  title: string;
  body: string;
  features: string[];
  cta: string;
  href: string;
}) {
  const isDev = variant === "developer";
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border p-8",
        isDev
          ? "bg-navy text-white border-navy"
          : "bg-white text-neutral-900 border-neutral-200",
      )}
    >
      <p
        className={cn(
          "text-[11px] font-semibold uppercase tracking-[0.08em]",
          isDev ? "text-blue-300" : "text-blue",
        )}
      >
        {eyebrow}
      </p>
      <h3
        className={cn(
          "mt-3 text-2xl font-bold tracking-tight",
          isDev ? "text-white" : "text-neutral-900",
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "mt-3 text-sm leading-relaxed",
          isDev ? "text-white/80" : "text-neutral-600",
        )}
      >
        {body}
      </p>
      <ul
        className={cn(
          "mt-6 space-y-2.5 text-sm",
          isDev ? "text-white/90" : "text-neutral-700",
        )}
      >
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check
              className={cn(
                "h-4 w-4 mt-0.5 flex-shrink-0",
                isDev ? "text-blue-300" : "text-blue",
              )}
            />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className={cn(
          "mt-8 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors",
          isDev
            ? "text-white hover:text-blue-200"
            : "text-blue hover:text-primary-hover",
        )}
      >
        {cta}
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Nigerian-native
// ─────────────────────────────────────────────────────────────

function NigerianNativeSection() {
  const items: { icon: LucideIcon; title: string; body: string }[] = [
    {
      icon: Banknote,
      title: "Paystack + Flutterwave",
      body: "Primary Nigerian rails, with bank-transfer-with-proof for large deposits.",
    },
    {
      icon: Globe,
      title: "NGN + USD dual pricing",
      body: "Diaspora buyers see USD prices and pay with international cards.",
    },
    {
      icon: Phone,
      title: "Nigerian phone formats",
      body: "+234 prefix optional. Termii SMS and WhatsApp Business (Phase 2) built in.",
    },
    {
      icon: ScrollText,
      title: "C of O as first-class",
      body: "Status tracking — Not started · Applied · In process · Issued. The thing buyers obsess over.",
    },
    {
      icon: MessageCircle,
      title: "Pidgin-friendly tooltips",
      body: "Helper text in the register your staff and buyers actually speak.",
    },
    {
      icon: ShieldCheck,
      title: "NDPR compliant",
      body: "Consent captured at registration. Data export on request. Row-level tenant isolation.",
    },
  ];

  return (
    <section id="nigerian" className="border-y border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
            Built for Nigeria
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
            Not a Western product with naira bolted on.
          </h2>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            Every design decision — from payment rails to C of O tracking —
            starts from how Lagos developers already work.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-lg border border-neutral-200 bg-white p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-blue/10">
                  <Icon className="h-4 w-4 text-blue" aria-hidden />
                </span>
                <h3 className="text-sm font-semibold text-neutral-900">
                  {title}
                </h3>
              </div>
              <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Demo
// ─────────────────────────────────────────────────────────────

function DemoSection() {
  return (
    <section id="demo">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
            Prototype
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
            See the product.
          </h2>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            Click through the live prototype. Both sides share the same design
            system; each is tuned for its audience.
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 gap-4">
          <Link
            href="/dashboard"
            className="group flex flex-col justify-between rounded-lg border border-neutral-200 bg-white p-6 transition-colors hover:border-blue"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
                Developer side
              </p>
              <h3 className="mt-2 text-lg font-semibold text-neutral-900">
                Operations dashboard
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                Dense sidebar-navigated workspace. Units, payments, tickets.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue group-hover:text-primary-hover">
              Open dashboard
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
          <Link
            href="/my"
            className="group flex flex-col justify-between rounded-lg border border-neutral-200 bg-white p-6 transition-colors hover:border-blue"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
                Buyer side
              </p>
              <h3 className="mt-2 text-lg font-semibold text-neutral-900">
                Branded buyer portal
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                Calm, mobile-first. Unit, payments, progress, messages, docs.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue group-hover:text-primary-hover">
              Open buyer portal
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        <p className="mt-6 text-xs text-neutral-500">
          Prototype mode. Backend connects once Supabase env vars are
          populated — data-driven screens land as we go.
        </p>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Final CTA
// ─────────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 75% 65%, white 1px, transparent 1px)",
          backgroundSize: "28px 28px, 28px 28px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight max-w-2xl mx-auto">
          Ready to run your off-plan sales from one dashboard?
        </h2>
        <p className="mt-4 text-white/70 leading-relaxed max-w-xl mx-auto">
          We&apos;re onboarding one Lagos developer now, then four more over the
          following 60 days. Join the cohort.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:hello@handelcores.com?subject=CoreDeed%20reference%20customer"
            className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-neutral-100 transition-colors"
          >
            Book a demo
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Sign in
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────────────────────

function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-neutral-500">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded bg-navy">
            <span className="h-2 w-2 rounded-sm bg-blue" aria-hidden />
          </span>
          <span className="font-semibold text-neutral-900">CoreDeed</span>
          <span className="text-neutral-400">by Handel Cores</span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="mailto:hello@handelcores.com"
            className="hover:text-neutral-900 transition-colors"
          >
            hello@handelcores.com
          </a>
          <span className="text-neutral-400">
            © {new Date().getFullYear()} Handel Cores
          </span>
        </div>
      </div>
    </footer>
  );
}
