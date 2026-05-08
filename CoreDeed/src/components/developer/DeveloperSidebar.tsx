"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Home,
  Users,
  CreditCard,
  HardHat,
  MessageSquare,
  BarChart3,
  Settings,
  LogOut,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  icon: LucideIcon;
  label: string;
  showBadge?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/projects", icon: Building2, label: "Projects" },
  { href: "/units", icon: Home, label: "Units" },
  { href: "/buyers", icon: Users, label: "Buyers" },
  { href: "/payments", icon: CreditCard, label: "Payments" },
  { href: "/construction", icon: HardHat, label: "Construction" },
  { href: "/messages", icon: MessageSquare, label: "Messages", showBadge: true },
  { href: "/reports", icon: BarChart3, label: "Reports" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export interface DeveloperSidebarProps {
  messageCount?: number;
  user?: { name: string; role: string; avatarUrl?: string };
}

export function DeveloperSidebar({
  messageCount = 0,
  user = { name: "David John", role: "Admin" },
}: DeveloperSidebarProps) {
  const pathname = usePathname();
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <aside className="flex w-60 flex-col bg-sidebar text-sidebar-foreground">
      <div className="px-6 py-5">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded bg-blue" aria-hidden />
          <span className="text-base font-semibold tracking-tight">
            CoreDeed
          </span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Primary">
        <ul className="space-y-0.5">
          {NAV_ITEMS.map(({ href, icon: Icon, label, showBadge }) => {
            const active =
              pathname === href || pathname.startsWith(`${href}/`);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-md py-2 text-sm transition-colors",
                    active
                      ? "bg-blue-600/20 text-white border-l-2 border-blue-400 pl-[10px] pr-3 font-medium"
                      : "pl-3 pr-3 text-white/60 hover:bg-white/10 hover:text-white",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  <span className="flex-1">{label}</span>
                  {showBadge && messageCount > 0 && (
                    <span className="ml-auto rounded-full bg-danger px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white tabular-nums">
                      {messageCount > 99 ? "99+" : messageCount}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-white/10 px-3 py-3">
        <div className="flex items-center gap-3 rounded-md px-2 py-2">
          {user.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.avatarUrl}
              alt=""
              className="h-8 w-8 rounded-full object-cover"
            />
          ) : (
            <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-medium text-white">
              {initials}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium text-white">
              {user.name}
            </p>
            <p className="truncate text-xs text-white/50">{user.role}</p>
          </div>
          <button
            type="button"
            aria-label="Sign out"
            className="rounded p-1.5 text-white/50 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
