"use client";
import { useState } from "react";

export default function LoginPage() {
  const [mode, setMode] = useState<'login'|'signup'>('login');
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/signup';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || 'Something went wrong');
      return;
    }
    if (mode === 'signup') {
      setMode('login');
      setError('Account created! Please log in.');
      setPassword("");
      return;
    }
    // Save JWT and redirect
    localStorage.setItem('token', data.token);
    window.location.href = '/';
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 to-cyan-950">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-2xl bg-white/10 p-8 shadow-2xl backdrop-blur">
        <h1 className="mb-6 text-3xl font-bold text-cyan-300 text-center">
          {mode === 'login' ? 'Login to SentinelTrade' : 'Create your account'}
        </h1>
        <label className="block mb-2 text-slate-200">Username</label>
        <input className="mb-4 w-full rounded px-3 py-2 bg-slate-900 text-white border border-cyan-700 focus:outline-none" value={username} onChange={e=>setUsername(e.target.value)} required />
        <label className="block mb-2 text-slate-200">Password</label>
        <input className="mb-4 w-full rounded px-3 py-2 bg-slate-900 text-white border border-cyan-700 focus:outline-none" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        {error && <div className="mb-4 text-center text-rose-400">{error}</div>}
        <button type="submit" className="w-full rounded bg-cyan-600 py-2 font-semibold text-white hover:bg-cyan-700 transition" disabled={loading}>
          {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Sign Up'}
        </button>
        <div className="mt-4 text-center">
          {mode === 'login' ? (
            <span className="text-slate-300">New here? <button type="button" className="text-cyan-300 underline" onClick={()=>setMode('signup')}>Create an account</button></span>
          ) : (
            <span className="text-slate-300">Already have an account? <button type="button" className="text-cyan-300 underline" onClick={()=>setMode('login')}>Login</button></span>
          )}
        </div>
      </form>
    </main>
  );
}
