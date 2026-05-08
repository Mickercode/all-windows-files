"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const CODE_LENGTH = 6;
const RESEND_SECONDS = 60;

export function OtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryPhone = searchParams.get("phone") ?? "";

  const [phone, setPhone] = useState(queryPhone);
  const [step, setStep] = useState<"phone" | "code">(
    queryPhone ? "code" : "phone",
  );
  const [digits, setDigits] = useState<string[]>(() =>
    Array.from({ length: CODE_LENGTH }, () => ""),
  );
  const [submitting, setSubmitting] = useState(false);
  const [resendIn, setResendIn] = useState(0);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const sendCode = useCallback(async (phoneNumber: string) => {
    setSubmitting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        phone: phoneNumber,
      });
      if (error) throw error;
      setStep("code");
      setResendIn(RESEND_SECONDS);
      toast.success("Code sent");
      // focus first box
      setTimeout(() => inputRefs.current[0]?.focus(), 50);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not send code",
      );
    } finally {
      setSubmitting(false);
    }
  }, []);

  async function onPhoneSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!phone) return;
    await sendCode(phone);
  }

  async function onVerify() {
    const token = digits.join("");
    if (token.length !== CODE_LENGTH) return;
    setSubmitting(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.verifyOtp({
        phone,
        token,
        type: "sms",
      });
      if (error) throw error;

      // Route by role: buyer → /my, developer → /dashboard.
      let target = "/dashboard";
      const userId = data?.user?.id;
      if (userId) {
        const { data: buyer } = await supabase
          .from("buyers")
          .select("id")
          .eq("id", userId)
          .maybeSingle();
        if (buyer) target = "/my";
      }
      router.push(target);
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Verification failed",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleDigitChange(i: number, value: string) {
    const clean = value.replace(/\D/g, "").slice(-1);
    setDigits((prev) => {
      const next = [...prev];
      next[i] = clean;
      return next;
    });
    if (clean && i < CODE_LENGTH - 1) {
      inputRefs.current[i + 1]?.focus();
    }
  }

  function handleKeyDown(
    i: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      e.preventDefault();
      inputRefs.current[i - 1]?.focus();
      setDigits((prev) => {
        const next = [...prev];
        next[i - 1] = "";
        return next;
      });
    } else if (e.key === "ArrowLeft" && i > 0) {
      inputRefs.current[i - 1]?.focus();
    } else if (e.key === "ArrowRight" && i < CODE_LENGTH - 1) {
      inputRefs.current[i + 1]?.focus();
    } else if (e.key === "Enter") {
      onVerify();
    }
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, CODE_LENGTH);
    if (!pasted) return;
    e.preventDefault();
    const filled = Array.from(
      { length: CODE_LENGTH },
      (_, i) => pasted[i] ?? "",
    );
    setDigits(filled);
    const nextFocus = Math.min(pasted.length, CODE_LENGTH - 1);
    inputRefs.current[nextFocus]?.focus();
  }

  const complete = digits.every((d) => d !== "");

  // STEP 1 — phone entry (shown when no phone is known yet)
  if (step === "phone") {
    return (
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
          Phone sign in
        </p>
        <h1 className="mt-2 text-3xl font-bold text-neutral-900">
          Verify with SMS
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          We&apos;ll text you a 6-digit code. Works with any Nigerian network.
        </p>

        <form onSubmit={onPhoneSubmit} className="mt-8 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone number</Label>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+234 801 234 5678"
            />
            <p className="text-xs text-neutral-500">
              Include the country code (+234 for Nigeria).
            </p>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={submitting || !phone}
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending…
              </>
            ) : (
              "Send code"
            )}
          </Button>
        </form>
      </div>
    );
  }

  // STEP 2 — 6-box code entry
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
        Phone sign in
      </p>
      <h1 className="mt-2 text-3xl font-bold text-neutral-900">
        Verify account
      </h1>
      <p className="mt-2 text-sm text-neutral-600">
        Enter the 6-digit code sent to{" "}
        <span className="font-medium text-neutral-900 font-mono tabular-nums">
          {phone}
        </span>
        .
      </p>

      <div
        className="mt-8 flex gap-2 justify-between"
        onPaste={handlePaste}
      >
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={1}
            value={digit}
            onChange={(e) => handleDigitChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            aria-label={`Digit ${i + 1} of ${CODE_LENGTH}`}
            className={cn(
              "h-12 w-12 text-center text-lg font-mono tabular-nums rounded-md border transition-colors",
              digit
                ? "border-primary bg-primary/5 text-neutral-900"
                : "border-neutral-200 bg-white text-neutral-900",
              "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30",
            )}
          />
        ))}
      </div>

      <Button
        onClick={onVerify}
        className="mt-6 w-full"
        disabled={!complete || submitting}
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Verifying…
          </>
        ) : (
          "Verify"
        )}
      </Button>

      <p className="mt-6 text-center text-sm text-neutral-600">
        Didn&apos;t receive the code?{" "}
        {resendIn > 0 ? (
          <span className="text-neutral-400 tabular-nums">
            Resend in {resendIn}s
          </span>
        ) : (
          <button
            type="button"
            onClick={() => sendCode(phone)}
            className="font-medium text-primary hover:underline disabled:opacity-50"
            disabled={submitting}
          >
            Resend code
          </button>
        )}
      </p>

      <button
        type="button"
        onClick={() => {
          setStep("phone");
          setDigits(Array.from({ length: CODE_LENGTH }, () => ""));
        }}
        className="mt-2 block mx-auto text-xs text-neutral-500 hover:text-neutral-900 hover:underline"
      >
        Use a different number
      </button>
    </div>
  );
}
