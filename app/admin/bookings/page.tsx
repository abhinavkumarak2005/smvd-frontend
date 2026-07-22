"use client";

import { useState } from "react";
import Link from "next/link";

const MOCK_BOOKINGS = [
  { id: "1", ref: "SMV-20260713-0148", user: "Rajan Kumar",     service: "Moolavar Abishegam",        date: "2026-07-20", session: "Morning", persons: 3, amount: 3000, status: "confirmed"        },
  { id: "2", ref: "SMV-20260713-0147", user: "Priya Venkat",    service: "Ganapathy Homam",            date: "2026-07-22", session: "Morning", persons: 2, amount: 7500, status: "pending_approval" },
  { id: "3", ref: "SMV-20260713-0146", user: "Sunder Lakshmi",  service: "Gold Chariot",              date: "2026-07-18", session: "Morning", persons: 4, amount: 5000, status: "confirmed"        },
  { id: "4", ref: "SMV-20260713-0145", user: "Anand Krishnan",  service: "Moolavar Sandhana Kaapu",  date: "2026-07-16", session: "Morning", persons: 1, amount: 1500, status: "pending_payment"  },
  { id: "5", ref: "SMV-20260713-0144", user: "Divya Sharma",    service: "Annadhanam Meals",          date: "2026-07-15", session: "Single",  persons: 1, amount: 1200, status: "cancelled"        },
  { id: "6", ref: "SMV-20260713-0143", user: "Murali Selvam",   service: "Silver Chariot",            date: "2026-07-14", session: "Evening", persons: 2, amount: 3500, status: "confirmed"        },
  { id: "7", ref: "SMV-20260713-0142", user: "Karthik Raman",   service: "Kavasam",                   date: "2026-07-13", session: "All Day", persons: 5, amount: 4000, status: "refunded"         },
];

const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  confirmed:        { label: "Confirmed",        cls: "admin-badge admin-badge-confirmed" },
  pending_approval: { label: "Pending Approval", cls: "admin-badge admin-badge-pending"   },
  pending_payment:  { label: "Pending Payment",  cls: "admin-badge admin-badge-pending"   },
  cancelled:        { label: "Cancelled",        cls: "admin-badge admin-badge-cancelled" },
  refunded:         { label: "Refunded",         cls: "admin-badge admin-badge-refunded"  },
};

const ALL_STATUSES = ["all", "confirmed", "pending_approval", "pending_payment", "cancelled", "refunded"];

export default function AdminBookingsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = MOCK_BOOKINGS.filter(b => {
    const matchSearch = !search || b.ref.includes(search) || b.user.toLowerCase().includes(search.toLowerCase()) || b.service.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === "all" || b.status === status;
    return matchSearch && matchStatus;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h1 className="admin-section-title">Bookings</h1>
          <p className="admin-section-sub">{MOCK_BOOKINGS.length} total bookings</p>
        </div>
        <button className="admin-btn-outline" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <svg style={{ width: 14, height: 14 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
          </svg>
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <svg style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", width: 14, height: 14, color: "var(--admin-mid)" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            type="text"
            className="admin-input"
            placeholder="Search reference, devotee, service…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: "32px" }}
          />
        </div>
        <select className="admin-select" value={status} onChange={e => setStatus(e.target.value)}>
          {ALL_STATUSES.map(s => (
            <option key={s} value={s}>{s === "all" ? "All statuses" : STATUS_BADGE[s]?.label}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="admin-card" style={{ padding: 0 }}>
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Devotee</th>
                <th>Service</th>
                <th>Date</th>
                <th>Session</th>
                <th>Persons</th>
                <th>Amount</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={9}>
                  <div className="admin-empty">
                    <svg style={{ width: 32, height: 32 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                    <p>No bookings match your filter</p>
                  </div>
                </td></tr>
              ) : filtered.map(b => (
                <tr key={b.id}>
                  <td><span style={{ fontFamily: "monospace", fontSize: "11px", color: "var(--admin-mid)" }}>{b.ref}</span></td>
                  <td style={{ fontWeight: 500 }}>{b.user}</td>
                  <td style={{ color: "var(--admin-mid)" }}>{b.service}</td>
                  <td>{b.date}</td>
                  <td><span className="admin-badge admin-badge-soft" style={{ fontSize: "11px" }}>{b.session}</span></td>
                  <td>{b.persons}</td>
                  <td style={{ fontWeight: 600 }}>₹{b.amount.toLocaleString("en-IN")}</td>
                  <td><span className={STATUS_BADGE[b.status]?.cls ?? "admin-badge admin-badge-soft"}>{STATUS_BADGE[b.status]?.label}</span></td>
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
    </div>
  );
}
