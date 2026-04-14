"use client";


import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
const UserBalance = dynamic(() => import("./UserBalance"), { ssr: false });

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/analytics", label: "Analytics" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/settings", label: "Settings" },
  { href: "/about", label: "About" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-3 text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950">
            <span className="text-lg font-black">S</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">Sentinel</p>
            <p className="text-lg font-semibold">Trade AI</p>
          </div>
        </Link>

        <div className="flex flex-wrap gap-2 items-center">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  active
                    ? "bg-white text-slate-950"
                    : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <div className="hidden md:flex items-center gap-4 ml-4">
          <UserBalance />
          <Link href="/logout" className="rounded-full px-4 py-2 text-sm bg-rose-600 text-white hover:bg-rose-700 transition font-semibold">Logout</Link>
        </div>
      </div>
    </nav>
  );
}
