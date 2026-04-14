"use client";
import { useEffect } from "react";

export default function LogoutPage() {
  useEffect(() => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }, []);
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 to-cyan-950">
      <div className="rounded-xl bg-white/10 px-8 py-6 text-center text-lg text-cyan-200 shadow-xl">
        Logging out...
      </div>
    </main>
  );
}
