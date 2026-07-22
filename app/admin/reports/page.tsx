"use client";
import AdminPageShell from "../_components/AdminPageShell";

const REPORTS = [
  { label: "Daily Summary",  desc: "Bookings, revenue, and occupancy for today", period: "Daily"   },
  { label: "Weekly Summary", desc: "Week-over-week booking and revenue comparison", period: "Weekly"  },
  { label: "Monthly Report", desc: "Comprehensive monthly operations report", period: "Monthly"  },
  { label: "Yearly Report",  desc: "Annual temple operations and financial summary", period: "Yearly"   },
];

export default function ReportsPage() {
  return (
    <AdminPageShell title="Reports & Analytics" sub="Generate and export operational reports">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
        {REPORTS.map(r => (
          <div key={r.label} className="admin-card">
            <span className="admin-badge admin-badge-soft" style={{ marginBottom: "12px", display: "inline-block" }}>{r.period}</span>
            <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--admin-ink)", margin: "0 0 6px" }}>{r.label}</h3>
            <p style={{ fontSize: "13px", color: "var(--admin-mid)", margin: "0 0 16px", lineHeight: 1.5 }}>{r.desc}</p>
            <div style={{ display: "flex", gap: "8px" }}>
              <button className="admin-btn-primary" style={{ flex: 1, fontSize: "12px", height: "32px" }}>Generate</button>
              <button className="admin-btn-outline" style={{ fontSize: "12px", height: "32px" }}>CSV</button>
            </div>
          </div>
        ))}
      </div>

      {/* Custom range */}
      <div className="admin-card">
        <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--admin-ink)", marginBottom: "12px" }}>Custom Date Range</h3>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
          <input type="date" className="admin-input" style={{ width: "auto", flex: "1 1 140px" }} />
          <span style={{ color: "var(--admin-mid)", fontSize: "13px" }}>to</span>
          <input type="date" className="admin-input" style={{ width: "auto", flex: "1 1 140px" }} />
          <button className="admin-btn-primary" style={{ whiteSpace: "nowrap" }}>Generate Report</button>
        </div>
      </div>
    </AdminPageShell>
  );
}
