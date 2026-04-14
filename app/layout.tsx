import type { Metadata } from "next";

import { BackgroundEffects } from "@/components/BackgroundEffects";

import Navigation from "@/components/Navigation";
import AuthGuard from "@/components/AuthGuard";

import "./globals.css";

export const metadata: Metadata = {
  title: "SentinelTrade AI",
  description: "A safer AI-guided trading dashboard with guardrails and portfolio insights.",
};


// ...existing code...
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-white">
        <BackgroundEffects />
        <Navigation />
        <AuthGuard>{children}</AuthGuard>
      </body>
    </html>
  );
}
