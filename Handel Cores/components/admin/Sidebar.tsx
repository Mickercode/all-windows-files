"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Inbox,
  LayoutDashboard,
  LogOut,
  Package,
  Users,
  UserSquare2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/app/admin/login/actions";

type NavItem = {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
};

const NAV: NavItem[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", icon: Briefcase },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/roles", label: "Roles", icon: UserSquare2 },
  { href: "/admin/team", label: "Team", icon: Users },
  { href: "/admin/submissions", label: "Submissions", icon: Inbox },
];

export function Sidebar({ submissionsNew }: { submissionsNew: number }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <aside className="hidden lg:flex flex-col w-60 shrink-0 border-r border-gray-200 bg-white h-screen sticky top-0">
      <div className="px-6 h-16 flex items-center gap-2.5 border-b border-gray-200">
        <Image
          src="/logo/mark-navy-removebg-preview.png"
          alt="Handel Cores"
          width={28}
          height={28}
          className="h-7 w-auto"
        />
        <span className="font-medium tracking-[0.08em] text-sm text-navy">
          ADMIN
        </span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          const showBadge =
            item.href === "/admin/submissions" && submissionsNew > 0;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-navy text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-black"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {showBadge ? (
                <span
                  className={cn(
                    "inline-flex items-center justify-center rounded-full text-[10px] font-medium h-5 min-w-[1.25rem] px-1.5",
                    active ? "bg-white/20 text-white" : "bg-blue text-white"
                  )}
                >
                  {submissionsNew}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <form action={logoutAction} className="p-3 border-t border-gray-200">
        <button
          type="submit"
          className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-black transition-colors"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Sign out</span>
        </button>
      </form>
    </aside>
  );
}
