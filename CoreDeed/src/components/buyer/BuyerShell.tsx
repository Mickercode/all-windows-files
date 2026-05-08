"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  CreditCard,
  TrendingUp,
  FolderOpen,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  icon: LucideIcon;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/my", icon: Home, label: "Home" },
  { href: "/my/payments", icon: CreditCard, label: "Payments" },
  { href: "/my/progress", icon: TrendingUp, label: "Progress" },
  { href: "/my/documents", icon: FolderOpen, label: "Docs" },
  { href: "/my/messages", icon: MessageCircle, label: "Messages" },
];

export interface BuyerShellProps {
  brand: {
    name: string;
    logoUrl?: string;
    primaryColor: string;
  };
  children: React.ReactNode;
}

export function BuyerShell({ brand, children }: BuyerShellProps) {
  const pathname = usePathname();

  return (
    <div
      className="flex min-h-screen flex-col bg-white"
      style={
        {
          "--brand-primary": brand.primaryColor,
        } as React.CSSProperties
      }
    >
      <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-16 w-full max-w-[960px] items-center gap-3 px-4 sm:px-6">
          {brand.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={brand.logoUrl}
              alt={brand.name}
              className="h-7 w-auto"
            />
          ) : (
            <div
              className="h-7 w-7 rounded"
              style={{ backgroundColor: brand.primaryColor }}
              aria-hidden
            />
          )}
          <span className="font-semibold text-neutral-900">{brand.name}</span>
          <span className="ml-auto text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-400">
            Buyer portal
          </span>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[960px] flex-1">
        <aside className="hidden w-56 shrink-0 border-r border-neutral-200 p-4 lg:block">
          <nav aria-label="Primary">
            <ul className="space-y-0.5">
              {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
                const active =
                  pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                        active
                          ? "bg-neutral-100 font-medium text-neutral-900"
                          : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900",
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      <Icon
                        className={cn(
                          "h-4 w-4",
                          active && "text-[var(--brand-primary)]",
                        )}
                      />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <main className="flex-1 pb-24 lg:pb-8">
          <div className="mx-auto w-full max-w-[640px] px-4 py-6 sm:px-6">
            {children}
          </div>
        </main>
      </div>

      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-neutral-200 bg-white lg:hidden"
      >
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active =
            pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-1 py-2 text-[11px] transition-colors",
                active ? "font-medium" : "text-neutral-500",
              )}
              style={active ? { color: brand.primaryColor } : undefined}
              aria-current={active ? "page" : undefined}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
