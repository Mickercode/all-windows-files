"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  ADMIN_COOKIE_MAX_AGE,
  safeCompare,
  signSession,
} from "@/lib/auth/admin-session";

export async function loginAction(
  _prev: { error: string } | undefined,
  formData: FormData
): Promise<{ error: string }> {
  const password = formData.get("password");
  const from = formData.get("from");

  if (typeof password !== "string" || !password) {
    return { error: "Password is required." };
  }

  const expected = process.env.ADMIN_PASSWORD ?? "";
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";

  if (!expected || !secret) {
    return { error: "Admin auth not configured. Set ADMIN_PASSWORD." };
  }

  // Equalise the timing whether the password matches or not.
  await new Promise((r) => setTimeout(r, 200));

  if (!safeCompare(password, expected)) {
    return { error: "Wrong password." };
  }

  const token = await signSession(secret);
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_COOKIE_MAX_AGE,
  });

  const target =
    typeof from === "string" && from.startsWith("/admin") ? from : "/admin";
  redirect(target);
}

export async function logoutAction(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}
