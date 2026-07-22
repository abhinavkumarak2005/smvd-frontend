"use client";

// ─── Calendar Manager ─────────────────────────────────────────────────────────
// Month grid: click a date to set it to open / blocked / partial

import { useState } from "react";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAYS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

type DateStatus = "open" | "blocked" | "partial";
type CalendarData = Record<string, DateStatus>;

// Mock — replace with GET /admin/calendar
const MOCK_CALENDAR: CalendarData = {
  "2026-07-10": "blocked",
  "2026-07-14": "partial",
  "2026-07-20": "blocked",
};

const STATUS_COLORS: Record<DateStatus, string> = {
  open:    "#ffffff",
  blocked: "#fef2f2",
  partial: "#fffbeb",
};
const STATUS_BORDERS: Record<DateStatus, string> = {
  open:    "var(--admin-hairline)",
  blocked: "#fecaca",
  partial: "#fde68a",
};

export default function CalendarManager() {
  const now   = new Date();
  const [year,  setYear]   = useState(now.getFullYear());
  const [month, setMonth]  = useState(now.getMonth());
  const [data,  setData]   = useState<CalendarData>(MOCK_CALENDAR);
  const [selected, setSelected] = useState<string | null>(null);
  const [modal, setModal]  = useState(false);

  const firstDay  = new Date(year, month, 1).getDay();
  const daysInMon = new Date(year, month + 1, 0).getDate();
  const cells     = Array.from({ length: firstDay + daysInMon }, (_, i) => i < firstDay ? null : i - firstDay + 1);

  const dateKey = (d: number) => `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  const handleDayClick = (d: number) => {
    setSelected(dateKey(d));
    setModal(true);
  };

  const setStatus = (status: DateStatus) => {
    if (!selected) return;
    setData(prev => ({ ...prev, [selected]: status }));
    setModal(false);
  };

  const prevMonth = () => { if (month === 0) { setYear(y => y - 1); setMonth(11); } else setMonth(m => m - 1); };
  const nextMonth = () => { if (month === 11) { setYear(y => y + 1); setMonth(0); } else setMonth(m => m + 1); };

  return (
    <>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "flex-start" }}>
        {/* Calendar card */}
        <div className="admin-card" style={{ flex: "1 1 480px", minWidth: 320 }}>
          {/* Month nav */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <button className="admin-btn-outline" style={{ height: 32, width: 32, padding: 0 }} onClick={prevMonth}>‹</button>
            <h2 style={{ fontSize: "16px", fontWeight: 600, color: "var(--admin-ink)" }}>
              {MONTHS[month]} {year}
            </h2>
            <button className="admin-btn-outline" style={{ height: 32, width: 32, padding: 0 }} onClick={nextMonth}>›</button>
          </div>

          {/* Day headers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px", marginBottom: "4px" }}>
            {DAYS.map(d => (
              <div key={d} style={{ textAlign: "center", fontSize: "11px", fontWeight: 500, color: "var(--admin-mid)", padding: "4px 0" }}>{d}</div>
            ))}
          </div>

          {/* Date cells */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px" }}>
            {cells.map((d, i) => {
              if (!d) return <div key={`empty-${i}`} />;
              const key    = dateKey(d);
              const status = data[key] ?? "open";
              const today  = new Date();
              const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

              return (
                <button
                  key={key}
                  onClick={() => handleDayClick(d)}
                  style={{
                    border: `1px solid ${STATUS_BORDERS[status]}`,
                    background: STATUS_COLORS[status],
                    borderRadius: "var(--admin-r-small)",
                    padding: "6px 4px",
                    fontSize: "13px",
                    fontWeight: isToday ? 600 : 400,
                    color: "var(--admin-ink)",
                    cursor: "pointer",
                    textAlign: "center",
                    outline: isToday ? "2px solid #0a0a0a" : "none",
                    outlineOffset: "1px",
                    transition: "all 0.1s ease",
                    position: "relative",
                  }}
                >
                  {d}
                  {status !== "open" && (
                    <span style={{
                      position: "absolute", bottom: 2, left: "50%", transform: "translateX(-50%)",
                      width: 4, height: 4, borderRadius: "50%",
                      background: status === "blocked" ? "#ef4444" : "#f59e0b",
                      display: "block",
                    }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="admin-card" style={{ minWidth: 200 }}>
          <h3 style={{ fontSize: "13px", fontWeight: 600, color: "var(--admin-ink)", marginBottom: "12px" }}>Legend</h3>
          {[
            { status: "open",    label: "Open",    desc: "All services available" },
            { status: "blocked", label: "Blocked", desc: "No bookings allowed" },
            { status: "partial", label: "Partial", desc: "Selected services only" },
          ].map(({ status, label, desc }) => (
            <div key={status} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
              <div style={{
                width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                background: STATUS_COLORS[status as DateStatus],
                border: `1px solid ${STATUS_BORDERS[status as DateStatus]}`,
              }} />
              <div>
                <p style={{ fontSize: "12px", fontWeight: 500, color: "var(--admin-ink)", margin: 0 }}>{label}</p>
                <p style={{ fontSize: "11px", color: "var(--admin-mid)", margin: 0 }}>{desc}</p>
              </div>
            </div>
          ))}
          <hr className="admin-divider" style={{ margin: "12px 0" }} />
          <p style={{ fontSize: "11px", color: "var(--admin-mid)" }}>Click any date to configure its booking status.</p>
        </div>
      </div>

      {/* Date config modal */}
      {modal && selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={() => setModal(false)}>
          <div className="admin-card" style={{ width: 320 }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: "16px", fontWeight: 600, color: "var(--admin-ink)", marginBottom: "4px" }}>Configure {selected}</h3>
            <p style={{ fontSize: "13px", color: "var(--admin-mid)", marginBottom: "16px" }}>Set the booking status for this date</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
              {(["open", "partial", "blocked"] as DateStatus[]).map(s => (
                <button key={s} className={`admin-btn-${s === "blocked" ? "destructive" : "outline"}`}
                  style={{ justifyContent: "flex-start", gap: "10px", height: 40, width: "100%" }}
                  onClick={() => setStatus(s)}>
                  <span>{s === "open" ? "✓" : s === "partial" ? "⚡" : "✕"}</span>
                  <span style={{ fontWeight: 500, textTransform: "capitalize" }}>{s}</span>
                  <span style={{ fontSize: "12px", color: "var(--admin-mid)", marginLeft: "auto", fontWeight: 400 }}>
                    {s === "open" ? "All services" : s === "partial" ? "Selected services" : "No bookings"}
                  </span>
                </button>
              ))}
            </div>
            <button className="admin-btn-ghost" style={{ width: "100%" }} onClick={() => setModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </>
  );
}
