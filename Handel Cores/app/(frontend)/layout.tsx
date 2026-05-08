import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "../globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { NavProgress } from "@/components/layout/NavProgress";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Handel Cores — Your operations, properly built.",
  description: "We build software that runs businesses. Lagos, Nigeria.",
  metadataBase: new URL("https://handelcores.com"),
  openGraph: {
    title: "Handel Cores",
    description: "Your operations, properly built.",
    url: "https://handelcores.com",
    siteName: "Handel Cores",
    type: "website",
  },
};

export default function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${GeistMono.variable}`}>
      <body className="min-h-screen flex flex-col">
        <NavProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
