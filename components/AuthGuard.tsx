"use client";
import { useEffect } from "react";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/login';
      }
    }
  }, []);
  return <>{children}</>;
}
