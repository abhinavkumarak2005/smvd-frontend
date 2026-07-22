"use client";
import AdminPageShell from "../_components/AdminPageShell";

const MOCK_DONATIONS = [
  { id: "1", ref: "SMV-EU-20260713-0021", name: "Anand Krishnan",  amount: 1001,  status: "success", date: "2026-07-13", cert: true  },
  { id: "2", ref: "SMV-EU-20260712-0018", name: "Priya Venkat",    amount: 501,   status: "success", date: "2026-07-12", cert: false },
  { id: "3", ref: "SMV-EU-20260712-0015", name: "Rajan Kumar",     amount: 5001,  status: "failed",  date: "2026-07-12", cert: true  },
  { id: "4", ref: "SMV-EU-20260711-0010", name: "Divya Sharma",    amount: 10001, status: "success", date: "2026-07-11", cert: true  },
];

export default function DonationsPage() {
  return (
    <AdminPageShell title="E-Undiyal Donations" sub="All donation transactions and 80G certificates"
      action={<button className="admin-btn-outline" style={{ display: "flex", alignItems: "center", gap: 6 }}>Export CSV</button>}>
      <div className="admin-card" style={{ padding: 0 }}>
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr><th>Reference</th><th>Donor</th><th>Amount</th><th>Date</th><th>Status</th><th>80G Cert</th><th></th></tr>
            </thead>
            <tbody>
              {MOCK_DONATIONS.map(d => (
                <tr key={d.id}>
                  <td><span style={{ fontFamily: "monospace", fontSize: "11px", color: "var(--admin-mid)" }}>{d.ref}</span></td>
                  <td style={{ fontWeight: 500 }}>{d.name}</td>
                  <td style={{ fontWeight: 600 }}>₹{d.amount.toLocaleString("en-IN")}</td>
                  <td>{d.date}</td>
                  <td><span className={`admin-badge ${d.status === "success" ? "admin-badge-confirmed" : "admin-badge-cancelled"}`}>{d.status}</span></td>
                  <td><span className={`admin-badge ${d.cert ? "admin-badge-soft" : ""}`} style={{ color: "var(--admin-mid)" }}>{d.cert ? "Requested" : "—"}</span></td>
                  <td><button className="admin-btn-outline" style={{ fontSize: "12px", height: "28px" }}>View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminPageShell>
  );
}
