"use client";
import { useState } from "react";
import AdminPageShell from "../_components/AdminPageShell";

const MOCK_NOTICES = [
  { id: "1", type: "banner",       title: "Online Booking Open",            body: "Book Moolavar Abishegam and other services online.", is_active: true,  priority: 2 },
  { id: "2", type: "announcement", title: "Vinayagar Chaturthi Schedule",   body: "Extended darshan timings during celebrations.",       is_active: true,  priority: 3 },
  { id: "3", type: "emergency",    title: "Temple Closed Tomorrow",         body: "Temple will be closed on 25 July for maintenance.",   is_active: false, priority: 1 },
];

const TYPE_COLORS: Record<string, string> = {
  banner: "#dbeafe", announcement: "#f0fdf4", emergency: "#fef2f2", homepage: "#f5f3ff", scheduled: "#fffbeb",
};

export default function NoticesPage() {
  const [notices, setNotices] = useState(MOCK_NOTICES);
  const toggle = (id: string) => setNotices(prev => prev.map(n => n.id === id ? { ...n, is_active: !n.is_active } : n));

  return (
    <AdminPageShell title="Notices" sub="Manage public announcements and banners"
      action={<button className="admin-btn-primary">+ New Notice</button>}>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {notices.map(n => (
          <div key={n.id} className="admin-card" style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                <span className="admin-badge" style={{ background: TYPE_COLORS[n.type] ?? "#f5f5f5", color: "#0a0a0a", border: "1px solid var(--admin-hairline)" }}>
                  {n.type}
                </span>
                <span style={{ fontSize: "11px", color: "var(--admin-mid)" }}>Priority {n.priority}</span>
              </div>
              <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--admin-ink)", margin: "0 0 2px" }}>{n.title}</p>
              <p style={{ fontSize: "13px", color: "var(--admin-mid)", margin: 0 }}>{n.body}</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
              <span className={`admin-badge ${n.is_active ? "admin-badge-confirmed" : "admin-badge-soft"}`}>
                {n.is_active ? "Active" : "Inactive"}
              </span>
              <button className="admin-btn-outline" style={{ fontSize: "12px", height: "28px" }} onClick={() => toggle(n.id)}>
                {n.is_active ? "Deactivate" : "Activate"}
              </button>
              <button className="admin-btn-outline" style={{ fontSize: "12px", height: "28px" }}>Edit</button>
              <button className="admin-btn-destructive" style={{ fontSize: "12px", height: "28px" }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </AdminPageShell>
  );
}
