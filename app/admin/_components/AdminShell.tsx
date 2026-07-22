"use client";

// ─── Admin Shell ─────────────────────────────────────────────────────────────
// Handles auth gate: if not logged in or not admin role → show login page.
// Otherwise: sidebar + content area.

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/auth-store";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import AdminLoginContent from "../login/AdminLoginContent";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const { user, token, hasAdminAccess } = useAuthStore();
  const pathname = usePathname();
  const router   = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Don't render until hydrated (avoids SSR mismatch with persisted state)
  if (!mounted) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "#f5f5f5" }}>
        <div className="admin-spinner" />
      </div>
    );
  }

  // Not logged in or insufficient role → show login
  if (!token || !user || !hasAdminAccess()) {
    return <AdminLoginContent />;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--admin-canvas)" }}>
      {/* ── Sidebar ── */}
      <AdminSidebar />

      {/* ── Main content ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <AdminHeader />
        <main style={{ flex: 1, padding: "24px 32px", maxWidth: "1200px", width: "100%" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
