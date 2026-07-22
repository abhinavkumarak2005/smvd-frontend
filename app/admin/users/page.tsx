"use client";
import AdminPageShell from "../_components/AdminPageShell";
const MOCK_USERS = [
  { id: "1", name: "Rajan Kumar",    email: "rajan@example.com",  role: "devotee",     phone: "+91 98765 43210", active: true,  bookings: 4  },
  { id: "2", name: "Priya Venkat",   email: "priya@smvd.org",     role: "staff",       phone: "+91 87654 32109", active: true,  bookings: 0  },
  { id: "3", name: "Anand Krishna",  email: "anand@smvd.org",     role: "admin",       phone: "+91 76543 21098", active: true,  bookings: 0  },
  { id: "4", name: "Sunder Ravi",    email: "sunder@example.com", role: "devotee",     phone: "+91 65432 10987", active: false, bookings: 2  },
];
const ROLE_BADGE: Record<string, string> = { devotee: "admin-badge-soft", staff: "admin-badge-solid", admin: "admin-badge-solid", super_admin: "admin-badge-solid" };
export default function UsersPage() {
  return (
    <AdminPageShell title="User Management" sub="View and manage registered devotees and staff">
      <div className="admin-card" style={{ padding: 0 }}>
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th><th>Bookings</th><th></th></tr></thead>
            <tbody>
              {MOCK_USERS.map(u => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 500 }}>{u.name}</td>
                  <td style={{ color: "var(--admin-mid)" }}>{u.email}</td>
                  <td style={{ fontFamily: "monospace", fontSize: "12px" }}>{u.phone}</td>
                  <td><span className={`admin-badge ${ROLE_BADGE[u.role]}`} style={{ textTransform: "capitalize" }}>{u.role.replace("_", " ")}</span></td>
                  <td><span className={`admin-badge ${u.active ? "admin-badge-confirmed" : "admin-badge-cancelled"}`}>{u.active ? "Active" : "Disabled"}</span></td>
                  <td>{u.bookings}</td>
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
