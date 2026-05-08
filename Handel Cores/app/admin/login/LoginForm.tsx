"use client";

import { useActionState } from "react";
import { Field, TextInput } from "@/components/admin/Field";
import { AdminButton } from "@/components/admin/AdminButton";
import { loginAction } from "./actions";

export function LoginForm({ from }: { from?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, undefined);

  return (
    <form action={formAction} className="mt-6 space-y-4">
      {from ? <input type="hidden" name="from" value={from} /> : null}
      <Field label="Password" name="password" required>
        <TextInput
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          autoFocus
        />
      </Field>

      {state?.error ? (
        <p role="alert" className="text-xs text-red-600">
          {state.error}
        </p>
      ) : null}

      <AdminButton type="submit" disabled={pending} className="w-full mt-2">
        {pending ? "Signing in..." : "Sign in"}
      </AdminButton>
    </form>
  );
}
