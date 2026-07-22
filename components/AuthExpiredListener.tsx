"use client";

// Auth expiration listener — clears store if backend returns 401
import { useEffect } from "react";
import { useAuthStore } from "@/lib/auth-store";

export function AuthExpiredListener() {
  const logout = useAuthStore(s => s.logout);

  useEffect(() => {
    const handler = () => logout();
    window.addEventListener("smvd:auth:expired", handler);
    return () => window.removeEventListener("smvd:auth:expired", handler);
  }, [logout]);

  return null;
}
