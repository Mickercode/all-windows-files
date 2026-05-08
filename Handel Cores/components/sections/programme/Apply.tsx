"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Role } from "@/lib/payload";

type Status = "idle" | "submitting" | "success" | "error";

export function Apply({ roles }: { roles: Role[] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [role, setRole] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const preselected = params.get("role") ?? "";
    if (preselected) setRole(preselected);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg(null);

    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "programme-apply", ...data }),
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
    <section id="apply" className="bg-black py-28">
      <Container>
        <div className="max-w-2xl mx-auto">
          <Eyebrow text="Apply" />
          <h2 className="text-h2 text-white">Apply.</h2>
          <p className="text-base text-white/50 mt-4">
            We read every application. We respond to every one.
          </p>

          {status === "success" ? (
            <SuccessPanel />
          ) : (
            <form onSubmit={onSubmit} className="space-y-4 mt-10" noValidate>
              <Field label="Full name" name="name">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className={inputClass}
                />
              </Field>

              <Field label="Email" name="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </Field>

              <Field label="Role applying for" name="role">
                {roles.length > 0 ? (
                  <select
                    id="role"
                    name="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select a role
                    </option>
                    {roles.map((r) => (
                      <option key={r.slug} value={r.slug}>
                        {r.title} ({r.product})
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id="role"
                    name="role"
                    type="text"
                    placeholder="No active openings. Write 'speculative' or note a product"
                    className={inputClass}
                  />
                )}
              </Field>

              <Field
                label="Why this programme (not why you want an internship)"
                name="reason"
              >
                <textarea
                  id="reason"
                  name="reason"
                  rows={5}
                  required
                  className={`${inputClass} resize-y`}
                />
              </Field>

              <Field
                label="Portfolio, LinkedIn, or GitHub"
                name="portfolio"
              >
                <input
                  id="portfolio"
                  name="portfolio"
                  type="text"
                  placeholder="Drop a link or two"
                  required
                  className={inputClass}
                />
              </Field>

              <Field label="AI tools you use and how" name="ai">
                <textarea
                  id="ai"
                  name="ai"
                  rows={3}
                  required
                  className={`${inputClass} resize-y`}
                />
              </Field>

              <Button
                variant="primary"
                size="lg"
                className="w-full mt-6"
                type="submit"
                disabled={status === "submitting"}
              >
                {status === "submitting"
                  ? "Sending..."
                  : "Send your application"}
              </Button>

              {status === "error" ? (
                <p
                  role="alert"
                  className="text-xs text-red-300 text-center mt-2"
                >
                  {errorMsg ??
                    "Something went wrong. Email mrcadeleye@gmail.com directly."}
                </p>
              ) : null}
            </form>
          )}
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
    <div className="rounded-2xl border border-white/10 bg-white/5 p-8 mt-10">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue/20 text-blue mb-4">
        <CheckCircle2 className="h-5 w-5" aria-hidden />
      </div>
      <h3 className="text-h3 text-white">Application received.</h3>
      <p className="mt-3 text-sm text-white/60">
        We read every application. We&apos;ll be in touch.
      </p>
    </div>
  );
}
