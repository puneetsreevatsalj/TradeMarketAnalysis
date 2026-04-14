"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [riskMode, setRiskMode] = useState("balanced");
  const [theme, setTheme] = useState("midnight");

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Settings</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Preference controls</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          This version turns the imported settings page into a cleaner control surface for
          environment preferences and guardrail behavior.
        </p>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <article className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6">
          <h2 className="text-2xl font-semibold text-white">Appearance</h2>
          <div className="mt-6 space-y-4">
            <label className="block text-sm text-slate-300">
              Theme
              <select
                value={theme}
                onChange={(event) => setTheme(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                <option value="midnight">Midnight glass</option>
                <option value="light">Light desk</option>
                <option value="auto">Auto</option>
              </select>
            </label>
          </div>
        </article>

        <article className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6">
          <h2 className="text-2xl font-semibold text-white">Risk handling</h2>
          <div className="mt-6 space-y-4">
            <label className="block text-sm text-slate-300">
              Risk mode
              <select
                value={riskMode}
                onChange={(event) => setRiskMode(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                <option value="defensive">Defensive</option>
                <option value="balanced">Balanced</option>
                <option value="aggressive">Aggressive</option>
              </select>
            </label>
          </div>
        </article>
      </section>

      <section className="mt-6 rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6">
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div>
            <h2 className="text-xl font-semibold text-white">Notifications</h2>
            <p className="mt-1 text-sm text-slate-400">
              Receive alerts when trades are blocked, approved, or require manual review.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNotifications((current) => !current)}
            className={`flex w-16 items-center rounded-full p-1 transition ${
              notifications ? "bg-cyan-400" : "bg-slate-700"
            }`}
          >
            <span
              className={`h-6 w-6 rounded-full bg-white transition ${
                notifications ? "translate-x-8" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </section>
    </main>
  );
}
