"use client";

import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "submitting" | "success" | "error";

export function GeneralEnquiryForm() {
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
        body: JSON.stringify({ formType: "general-contact", ...data }),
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

  if (status === "success") {
    return (
      <div className="rounded-xl bg-lblue p-6 border border-navy/10">
        <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue/10 text-blue mb-3">
          <CheckCircle2 className="h-5 w-5" aria-hidden />
        </div>
        <div className="text-base font-medium text-black">Sent.</div>
        <p className="text-sm text-body mt-2">
          We&apos;ll be in touch. If it&apos;s urgent, email{" "}
          <a
            href="mailto:mrcadeleye@gmail.com"
            className="text-blue hover:underline underline-offset-4"
          >
            mrcadeleye@gmail.com
          </a>{" "}
          directly.
        </p>
      </div>
    );
  }

  return (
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

      <Field label="Subject" name="subject">
        <input
          id="subject"
          name="subject"
          type="text"
          required
          className={inputClass}
        />
      </Field>

      <Field label="Message" name="message">
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className={`${inputClass} resize-y`}
        />
      </Field>

      <Button
        variant="navy"
        className="w-full mt-4"
        type="submit"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending..." : "Send"}
      </Button>

      {status === "error" ? (
        <p role="alert" className="text-xs text-red-600 mt-2">
          {errorMsg ??
            "Something went wrong. Email mrcadeleye@gmail.com directly."}
        </p>
      ) : null}
    </form>
  );
}

const inputClass =
  "bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-black placeholder-gray-400 text-sm focus:outline-none focus:border-blue w-full transition-colors";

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
        className="block text-xs text-body uppercase tracking-wider mb-1 font-medium"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
