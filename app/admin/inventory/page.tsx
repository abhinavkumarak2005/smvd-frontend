"use client";
import AdminPageShell from "../_components/AdminPageShell";

const MOCK_INVENTORY = [
  { service: "Moolavar Abishegam",    date: "2026-07-20", session: "Morning",   capacity: 10, confirmed: 7, pending: 1, blocked: false },
  { service: "Ganapathy Homam",       date: "2026-07-22", session: "Morning",   capacity: 5,  confirmed: 3, pending: 0, blocked: false },
  { service: "Gold Chariot",          date: "2026-07-18", session: "Morning",   capacity: 1,  confirmed: 1, pending: 0, blocked: false },
  { service: "Gold Chariot",          date: "2026-07-18", session: "Evening",   capacity: 1,  confirmed: 0, pending: 0, blocked: true  },
  { service: "Annadhanam Meals",      date: "2026-07-15", session: "Session 1", capacity: 20, confirmed: 18, pending: 2, blocked: false },
];

export default function InventoryPage() {
  return (
    <AdminPageShell title="Slot Inventory" sub="Manage per-slot capacity and block slots">
      <div className="admin-card" style={{ padding: 0 }}>
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Service</th><th>Date</th><th>Session</th>
                <th>Capacity</th><th>Confirmed</th><th>Pending</th><th>Available</th><th>Status</th><th></th>
              </tr>
            </thead>
            <tbody>
              {MOCK_INVENTORY.map((row, i) => {
                const avail = row.capacity - row.confirmed - row.pending;
                return (
                  <tr key={i}>
                    <td style={{ fontWeight: 500 }}>{row.service}</td>
                    <td>{row.date}</td>
                    <td><span className="admin-badge admin-badge-soft" style={{ fontSize: "11px" }}>{row.session}</span></td>
                    <td>{row.capacity}</td>
                    <td style={{ color: "#166534", fontWeight: 500 }}>{row.confirmed}</td>
                    <td style={{ color: "#92400e" }}>{row.pending}</td>
                    <td style={{ fontWeight: 600, color: avail === 0 ? "var(--admin-ember)" : "var(--admin-ink)" }}>{avail}</td>
                    <td>
                      {row.blocked
                        ? <span className="admin-badge admin-badge-cancelled">Blocked</span>
                        : avail === 0
                          ? <span className="admin-badge" style={{ background: "#fef2f2", color: "#991b1b", border: "1px solid #fecaca" }}>Full</span>
                          : <span className="admin-badge admin-badge-confirmed">Open</span>
                      }
                    </td>
                    <td>
                      <button className="admin-btn-outline" style={{ fontSize: "12px", height: "28px" }}>
                        {row.blocked ? "Unblock" : "Block"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminPageShell>
  );
}
