import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const PROTECTED_DEVELOPER_PREFIXES = [
  "/dashboard",
  "/projects",
  "/units",
  "/buyers",
  "/payments",
  "/construction",
  "/messages",
  "/reports",
  "/settings",
];

const PROTECTED_BUYER_PREFIXES = ["/my"];

const AUTH_ROUTES = ["/login", "/magic-link", "/otp"];

function matchesPrefix(pathname: string, prefixes: readonly string[]) {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export async function middleware(request: NextRequest) {
  // Prototype mode: if Supabase env vars aren't set, skip auth enforcement.
  // This keeps the scaffold navigable while the project is still being wired
  // to a real Supabase instance.
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return NextResponse.next({ request });
  }

  const { response, user } = await updateSession(request);
  const { pathname } = request.nextUrl;

  const isProtected =
    matchesPrefix(pathname, PROTECTED_DEVELOPER_PREFIXES) ||
    matchesPrefix(pathname, PROTECTED_BUYER_PREFIXES);

  if (!user && isProtected) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (user && matchesPrefix(pathname, AUTH_ROUTES)) {
    // TODO: once buyer vs developer role can be read from the session,
    // route buyers to /my and developers to /dashboard.
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
