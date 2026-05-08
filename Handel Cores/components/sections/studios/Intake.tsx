"use client";

import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

const URGENCY_OPTIONS = ["ASAP", "Within 3 months", "Planning ahead"];
const BUDGET_OPTIONS = [
  "Under ₦1M",
  "₦1M–5M",
  "₦5M–20M",
  "₦20M+",
];
const TRUST_SIGNALS = [
  "Response within 24 hours",
  "Honest fit assessment",
  "No obligation, just a conversation",
];

type Status = "idle" | "submitting" | "success" | "error";

export function StudiosIntake() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg(null);

    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "studios-intake", ...data }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error ?? "Submission failed");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <section id="intake" className="bg-black py-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <Eyebrow text="Start a Project" />
            <h2 className="text-h2 text-white">Tell us what&apos;s broken.</h2>
            <p className="mt-4 text-large text-white/50">
              We&apos;ll tell you honestly whether we can fix it and what
              that looks like.
            </p>

            <ul className="mt-10 space-y-4">
              {TRUST_SIGNALS.map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <CheckCircle2
                    className="h-4 w-4 text-blue flex-shrink-0"
                    aria-hidden
                  />
                  <span className="text-sm text-white/60">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            {status === "success" ? (
              <SuccessPanel />
            ) : (
              <form onSubmit={onSubmit} className="space-y-4" noValidate>
                <Field label="Name" name="name">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className={inputClass}
                  />
                </Field>

                <Field label="Company" name="company">
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    autoComplete="organization"
                    className={inputClass}
                  />
                </Field>

                <Field label="What's the problem?" name="problem">
                  <textarea
                    id="problem"
                    name="problem"
                    rows={5}
                    required
                    className={`${inputClass} resize-y`}
                  />
                </Field>

                <Field label="How urgent?" name="urgency">
                  <select
                    id="urgency"
                    name="urgency"
                    defaultValue=""
                    required
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select one
                    </option>
                    {URGENCY_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Budget range" name="budget">
                  <select
                    id="budget"
                    name="budget"
                    defaultValue=""
                    required
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select one
                    </option>
                    {BUDGET_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="How did you find us?" name="source">
                  <input
                    id="source"
                    name="source"
                    type="text"
                    required
                    className={inputClass}
                  />
                </Field>

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full mt-6"
                  type="submit"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? "Sending..." : "Send it over"}
                </Button>

                {status === "error" ? (
                  <p
                    role="alert"
                    className="text-xs text-red-300 text-center mt-2"
                  >
                    {errorMsg ??
                      "Something went wrong. Please email mrcadeleye@gmail.com directly."}
                  </p>
                ) : null}

                <p className="text-xs text-white/30 text-center mt-3">
                  We read every submission. If we&apos;re not the right fit,
                  we&apos;ll say so and point you somewhere that is.
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

const inputClass =
  "bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue w-full transition-colors";

function Field({
  label,
  name,
  children,
}: {
  label: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs text-white/50 uppercase tracking-wider mb-1"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function SuccessPanel() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue/20 text-blue mb-4">
        <CheckCircle2 className="h-5 w-5" aria-hidden />
      </div>
      <h3 className="text-h3 text-white">Got it.</h3>
      <p className="mt-3 text-sm text-white/60">
        We&apos;ll be in touch within 24 hours with whether we&apos;re the
        right fit and what working together looks like. If you&apos;d rather
        write directly, we&apos;re at{" "}
        <a
          href="mailto:mrcadeleye@gmail.com"
          className="text-blue hover:text-blue-hover underline underline-offset-4"
        >
          mrcadeleye@gmail.com
        </a>
        .
      </p>
    </div>
  );
}
