import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { Sidebar } from "@/components/admin/Sidebar";
import { adminSupabase } from "@/lib/admin/supabase";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Handel Cores Admin",
  robots: { index: false, follow: false },
};

async function getSubmissionsCount(): Promise<number> {
  try {
    const { count } = await adminSupabase()
      .from("submissions")
      .select("*", { count: "exact", head: true })
      .eq("status", "new");
    return count ?? 0;
  } catch {
    return 0;
  }
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const submissionsNew = await getSubmissionsCount();

  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-gray-50 text-black font-sans antialiased">
        <div className="flex min-h-screen">
          <Sidebar submissionsNew={submissionsNew} />
          <div className="flex-1 min-w-0">
            <main className="px-6 lg:px-10 py-8 lg:py-12 max-w-5xl mx-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
