"use client";
import AdminPageShell from "../_components/AdminPageShell";
const MOCK_SERVICES = [
  { id: "1", name: "Moolavar Abishegam",        category: "Abhisegam",    price: 250000,  advance: 3, capacity: 10, active: true  },
  { id: "2", name: "Ganapathy Homam",            category: "Homam",        price: 750000,  advance: 5, capacity: 5,  active: true  },
  { id: "3", name: "Moolavar Sandhana Kaapu",   category: "Kaapu",        price: 150000,  advance: 3, capacity: 5,  active: true  },
  { id: "4", name: "Moolavar Vennai Kaapu",     category: "Kaapu",        price: 120000,  advance: 3, capacity: 5,  active: true  },
  { id: "5", name: "Kavasam",                    category: "Kavasam",      price: 200000,  advance: 3, capacity: 5,  active: true  },
  { id: "6", name: "Gold Chariot",               category: "Chariot",      price: 500000,  advance: 3, capacity: 1,  active: true  },
  { id: "7", name: "Silver Chariot",             category: "Chariot",      price: 350000,  advance: 3, capacity: 1,  active: true  },
  { id: "8", name: "Urchavar Thirukalyanam",     category: "Thirukalyanam",price: 1000000, advance: 3, capacity: 5,  active: false },
  { id: "9", name: "Annadhanam Prasadha Thonnai",category: "Annadhanam",   price: 50000,   advance: 3, capacity: 20, active: true  },
  { id: "10", name: "Annadhanam Meals",          category: "Annadhanam",   price: 120000,  advance: 3, capacity: 30, active: true  },
];
export default function ServicesPage() {
  return (
    <AdminPageShell title="Services Manager" sub="Configure bookable temple services (Super Admin only)"
      action={<button className="admin-btn-primary">+ New Service</button>}>
      <div className="admin-card" style={{ padding: 0 }}>
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead><tr><th>#</th><th>Service</th><th>Category</th><th>Price</th><th>Advance Days</th><th>Capacity/Session</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {MOCK_SERVICES.map((s, i) => (
                <tr key={s.id}>
                  <td style={{ color: "var(--admin-mid)", fontFamily: "monospace", fontSize: "11px" }}>{String(i + 1).padStart(2, "0")}</td>
                  <td style={{ fontWeight: 500 }}>{s.name}</td>
                  <td><span className="admin-badge admin-badge-soft" style={{ fontSize: "11px" }}>{s.category}</span></td>
                  <td style={{ fontWeight: 600 }}>₹{(s.price / 100).toLocaleString("en-IN")}</td>
                  <td>{s.advance} days</td>
                  <td>{s.capacity}</td>
                  <td><span className={`admin-badge ${s.active ? "admin-badge-confirmed" : "admin-badge-cancelled"}`}>{s.active ? "Active" : "Inactive"}</span></td>
                  <td style={{ display: "flex", gap: "6px" }}>
                    <button className="admin-btn-outline" style={{ fontSize: "12px", height: "28px" }}>Edit</button>
                    <button className="admin-btn-outline" style={{ fontSize: "12px", height: "28px", color: s.active ? "var(--admin-ember)" : undefined }}>
                      {s.active ? "Disable" : "Enable"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminPageShell>
  );
}
