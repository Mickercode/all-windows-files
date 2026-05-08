"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Thin top bar that animates briefly on every route change. Cheaper than a
// full-page loader and signals navigation immediately without blocking the
// page content underneath.
export function NavProgress() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
    const timer = setTimeout(() => setActive(false), 600);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (!active) return null;
  return (
    <div
      aria-hidden
      className="fixed top-0 left-0 right-0 z-[80] h-0.5 bg-blue/15 overflow-hidden"
    >
      <div className="absolute inset-y-0 w-1/3 bg-blue animate-top-bar-progress" />
    </div>
  );
}
