"use client";
import { useState } from "react";
import AdminPageShell from "../_components/AdminPageShell";

const MOCK_RULES = [
  { id: "1", service_a: "Gold Chariot",   service_b: "Ganapathy Homam",       rule_type: "mutex",    is_active: true,  desc: "Chariot cannot be booked on a Homam day (same date)" },
  { id: "2", service_a: "Sandhana Kaapu", service_b: "Kavasam",               rule_type: "mutex",    is_active: true,  desc: "Kaapu and Kavasam are mutually exclusive per devotee" },
  { id: "3", service_a: "Gold Chariot",   service_b: "Silver Chariot",         rule_type: "one_of",   is_active: true,  desc: "Only one chariot service per date" },
  { id: "4", service_a: "Thirukalyanam", service_b: "Gold Chariot",            rule_type: "requires", is_active: false, desc: "Thirukalyanam requires at least one chariot service" },
];

const RULE_COLORS: Record<string, { bg: string; color: string }> = {
  mutex:    { bg: "#fef2f2", color: "#991b1b" },
  one_of:   { bg: "#fffbeb", color: "#92400e" },
  requires: { bg: "#f0fdf4", color: "#166534" },
};

export default function ConflictRulesPage() {
  const [rules, setRules] = useState(MOCK_RULES);
  const toggle = (id: string) => setRules(prev => prev.map(r => r.id === id ? { ...r, is_active: !r.is_active } : r));

  return (
    <AdminPageShell title="Conflict Rules" sub="Data-driven mutual exclusivity rules (Super Admin only)"
      action={<button className="admin-btn-primary">+ New Rule</button>}>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {rules.map(r => {
          const col = RULE_COLORS[r.rule_type] ?? { bg: "#f5f5f5", color: "#737373" };
          return (
            <div key={r.id} className="admin-card" style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
              <span className="admin-badge" style={{ background: col.bg, color: col.color, border: `1px solid ${col.bg}`, flexShrink: 0 }}>
                {r.rule_type}
              </span>
              <div style={{ flex: 1, minWidth: 200 }}>
                <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--admin-ink)", margin: "0 0 2px" }}>
                  {r.service_a} ↔ {r.service_b}
                </p>
                <p style={{ fontSize: "12px", color: "var(--admin-mid)", margin: 0 }}>{r.desc}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span className={`admin-badge ${r.is_active ? "admin-badge-confirmed" : "admin-badge-cancelled"}`}>
                  {r.is_active ? "Active" : "Disabled"}
                </span>
                <button className="admin-btn-outline" style={{ fontSize: "12px", height: "28px" }} onClick={() => toggle(r.id)}>
                  {r.is_active ? "Disable" : "Enable"}
                </button>
                <button className="admin-btn-outline" style={{ fontSize: "12px", height: "28px" }}>Edit</button>
              </div>
            </div>
          );
        })}
      </div>
    </AdminPageShell>
  );
}
