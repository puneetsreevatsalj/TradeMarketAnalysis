"use client";
import { useEffect, useState } from "react";

export default function UserBalance() {
  const [balance, setBalance] = useState<number|null>(null);
  const [username, setUsername] = useState<string|null>(null);
  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) return;
    fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setBalance(data.balance);
        setUsername(data.username);
      });
  }, []);
  if (balance === null) return null;
  return (
    <div className="flex items-center gap-3 rounded-xl bg-cyan-900/60 px-4 py-2 shadow border border-cyan-700">
      <span className="text-cyan-200 font-semibold">{username}</span>
      <span className="text-slate-300">|</span>
      <span className="text-cyan-300 font-bold text-lg">Balance:</span>
      <span className="text-cyan-100 font-mono text-lg">Rs. {balance.toLocaleString("en-IN")}</span>
    </div>
  );
}
