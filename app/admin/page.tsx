"use client";

// ─── Admin Dashboard — KPI Overview ─────────────────────────────────────────
// Stat blocks + recent bookings + quick actions
// Fetches from /admin/dashboard/kpis once backend is connected

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/lib/auth-store";
import { api } from "@/lib/api";

// Mock KPI data until API is wired
const MOCK_KPIS = {
  revenue_mtd_paise:      245000 * 100,
  total_bookings_mtd:     148,
  confirmed_bookings:     132,
  pending_approval:       4,
  cancellations_mtd:      12,
  occupancy_rate:         78.4,
  conversion_rate:        89.2,
  e_undiyal_mtd_paise:    89000 * 100,
  active_users_30d:       203,
};

const MOCK_RECENT = [
  { id: "1", ref: "SMV-20260713-0148", service: "Moolavar Abishegam",    date: "2026-07-20", persons: 3, status: "confirmed",        amount: 3000 },
  { id: "2", ref: "SMV-20260713-0147", service: "Ganapathy Homam",       date: "2026-07-22", persons: 2, status: "pending_approval", amount: 7500 },
  { id: "3", ref: "SMV-20260713-0146", service: "Gold Chariot",          date: "2026-07-18", persons: 4, status: "confirmed",        amount: 5000 },
  { id: "4", ref: "SMV-20260713-0145", service: "Moolavar Sandhana Kaapu", date: "2026-07-16", persons: 1, status: "pending_payment", amount: 1500 },
  { id: "5", ref: "SMV-20260713-0144", service: "Annadhanam Meals",      date: "2026-07-15", persons: 1, status: "cancelled",        amount: 1200 },
];

const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  confirmed:        { label: "Confirmed",        cls: "admin-badge admin-badge-confirmed" },
  pending_approval: { label: "Pending Approval", cls: "admin-badge admin-badge-pending"   },
  pending_payment:  { label: "Pending Payment",  cls: "admin-badge admin-badge-pending"   },
  cancelled:        { label: "Cancelled",        cls: "admin-badge admin-badge-cancelled" },
  refunded:         { label: "Refunded",         cls: "admin-badge admin-badge-refunded"  },
};

function fmt(paise: number) {
  return "₹" + (paise / 100).toLocaleString("en-IN");
}

export default function AdminDashboardPage() {
  const { user, token } = useAuthStore();
  const [kpis, setKpis]   = useState(MOCK_KPIS);
  const [recent, setRecent] = useState(MOCK_RECENT);

  // TODO: replace with real API once backend ready
  // useEffect(() => {
  //   api.get("/admin/dashboard/kpis", token).then(setKpis);
  //   api.get("/admin/bookings?limit=5&sort=created_at:desc", token).then(r => setRecent(r.items));
  // }, [token]);

  const now = new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* ── Page header ── */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h1 className="admin-section-title">Good {getGreeting()}, {user?.full_name?.split(" ")[0] ?? "Admin"}</h1>
          <p className="admin-section-sub">{now} overview</p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <Link href="/admin/bookings" className="admin-btn-outline" style={{ textDecoration: "none" }}>
            View all bookings
          </Link>
          <Link href="/admin/reports" className="admin-btn-primary" style={{ textDecoration: "none" }}>
            Export report
          </Link>
        </div>
      </div>

      {/* ── KPI Grid ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
        <StatCard label="Revenue (MTD)"        value={fmt(kpis.revenue_mtd_paise)} sub="This month" />
        <StatCard label="Total Bookings (MTD)" value={String(kpis.total_bookings_mtd)} sub={`${kpis.confirmed_bookings} confirmed`} />
        <StatCard label="Pending Approval"     value={String(kpis.pending_approval)} sub="Needs action" accent={kpis.pending_approval > 0} />
        <StatCard label="Occupancy Rate"       value={`${kpis.occupancy_rate}%`} sub="Avg. across services" />
        <StatCard label="Conversion Rate"      value={`${kpis.conversion_rate}%`} sub="Paid / attempted" />
        <StatCard label="E-Undiyal (MTD)"      value={fmt(kpis.e_undiyal_mtd_paise)} sub="Donations received" />
        <StatCard label="Active Users (30d)"   value={String(kpis.active_users_30d)} sub="Unique devotees" />
        <StatCard label="Cancellations (MTD)"  value={String(kpis.cancellations_mtd)} sub="This month" />
      </div>

      {/* ── Pending Approvals alert ── */}
      {kpis.pending_approval > 0 && (
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "14px 20px",
          background: "#fffbeb",
          border: "1px solid #fde68a",
          borderRadius: "var(--admin-r-nested)",
          gap: "12px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <svg style={{ width: 16, height: 16, color: "#b45309", flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            <p style={{ fontSize: "13px", color: "#92400e", margin: 0 }}>
              <strong>{kpis.pending_approval} bookings</strong> are waiting for your approval (Chariot bookings with Ganapathy Homam conflict).
            </p>
          </div>
          <Link href="/admin/bookings?status=pending_approval" className="admin-btn-outline" style={{ fontSize: "12px", height: "30px", textDecoration: "none", whiteSpace: "nowrap" }}>
            Review now
          </Link>
        </div>
      )}

      {/* ── Recent bookings ── */}
      <div className="admin-card" style={{ padding: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid var(--admin-hairline)" }}>
          <div>
            <h2 style={{ fontSize: "16px", fontWeight: 600, color: "var(--admin-ink)", margin: 0 }}>Recent Bookings</h2>
            <p style={{ fontSize: "13px", color: "var(--admin-mid)", marginTop: "2px" }}>Latest 5 booking transactions</p>
          </div>
          <Link href="/admin/bookings" className="admin-btn-ghost" style={{ fontSize: "12px", height: "30px", textDecoration: "none" }}>
            View all →
          </Link>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Service</th>
                <th>Date</th>
                <th>Persons</th>
                <th>Amount</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {recent.map(b => (
                <tr key={b.id}>
                  <td>
                    <span style={{ fontFamily: "monospace", fontSize: "12px", color: "var(--admin-mid)" }}>{b.ref}</span>
                  </td>
                  <td style={{ fontWeight: 500 }}>{b.service}</td>
                  <td style={{ color: "var(--admin-mid)" }}>{b.date}</td>
                  <td>{b.persons}</td>
                  <td style={{ fontWeight: 600 }}>₹{b.amount.toLocaleString("en-IN")}</td>
                  <td>
                    <span className={STATUS_BADGE[b.status]?.cls ?? "admin-badge admin-badge-soft"}>
                      {STATUS_BADGE[b.status]?.label ?? b.status}
                    </span>
                  </td>
                  <td>
                    <Link href={`/admin/bookings/${b.id}`} className="admin-btn-outline" style={{ fontSize: "12px", height: "28px", textDecoration: "none" }}>
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Quick Actions ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
        {[
          { label: "Block a date",       href: "/admin/calendar",    icon: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" },
          { label: "Post a notice",      href: "/admin/notices",     icon: "M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" },
          { label: "View inventory",     href: "/admin/inventory",   icon: "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" },
          { label: "Export monthly report", href: "/admin/reports",  icon: "M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" },
        ].map(item => (
          <Link key={item.href} href={item.href} style={{ textDecoration: "none" }}>
            <div className="admin-card" style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", transition: "box-shadow 0.15s ease" }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 0 1px rgba(23,23,23,0.12), 0 4px 12px rgba(0,0,0,0.1)")}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = "var(--admin-card-shadow)")}
            >
              <div style={{ width: 32, height: 32, borderRadius: "var(--admin-r-small)", background: "var(--admin-canvas)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg style={{ width: 16, height: 16, color: "var(--admin-ink)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                </svg>
              </div>
              <span style={{ fontSize: "13px", fontWeight: 500, color: "var(--admin-ink)" }}>{item.label}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, accent }: { label: string; value: string; sub: string; accent?: boolean }) {
  return (
    <div className="admin-card">
      <p className="admin-stat-label">{label}</p>
      <p className="admin-stat-value" style={{ color: accent ? "var(--admin-ember)" : undefined }}>
        {value}
      </p>
      <p className="admin-stat-sub">{sub}</p>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
}
