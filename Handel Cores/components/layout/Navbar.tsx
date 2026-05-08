"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/studios", label: "Studios" },
  { href: "/labs", label: "Labs" },
  { href: "/work", label: "Work" },
  { href: "/programme", label: "Programme" },
  { href: "/about", label: "About" },
];

const LOGO_SRC = "/logo/mark-navy-removebg-preview.png";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center"
            aria-label="Handel Cores home"
          >
            <Image
              src={LOGO_SRC}
              alt="Handel Cores"
              width={36}
              height={36}
              priority
              className="h-9 w-auto"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-normal text-gray-600 hover:text-black transition-colors duration-150",
                  isActive(link.href) && "text-black underline underline-offset-4"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center justify-center rounded-lg font-medium text-sm bg-navy text-white px-4 py-2 hover:bg-navy/90 transition-colors duration-150"
            >
              Start a Project
            </Link>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy hover:bg-gray-100 transition-colors duration-150"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black flex flex-col transition-transform duration-300 ease-out",
          open ? "translate-y-0" : "-translate-y-full"
        )}
        aria-hidden={!open}
      >
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <span className="inline-flex items-center">
            <Image
              src={LOGO_SRC}
              alt="Handel Cores"
              width={36}
              height={36}
              className="h-9 w-auto [filter:brightness(0)_invert(1)]"
            />
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-3xl sm:text-4xl font-medium text-white py-3 hover:text-blue transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-12 inline-flex items-center justify-center rounded-lg bg-blue text-white font-medium px-6 py-3 text-base hover:bg-blue-hover transition-colors w-full sm:w-auto sm:self-start"
          >
            Start a Project
          </Link>
        </nav>
      </div>
    </>
  );
}
