"use client";
import Link from "next/link";
import AdminPageShell from "../../_components/AdminPageShell";

export default function BookingDetailPage({ params }: { params: { id: string } }) {
  // TODO: fetch real booking from GET /admin/bookings/{id}
  const mockBooking = {
    id: params.id,
    ref: "SMV-20260713-0148",
    service: "Moolavar Abishegam",
    date: "2026-07-20",
    session: "Morning (6:30–9:00 AM)",
    status: "confirmed",
    amount: 3000,
    payment_id: "pay_test_abcd1234",
    created_at: "2026-07-13 09:42 IST",
    user: { name: "Rajan Kumar", email: "rajan@example.com", phone: "+91 98765 43210" },
    persons: [
      { name: "Rajan Kumar", dob: "1985-05-12", nakshatra: "Rohini", gotram: "Kashyapa" },
      { name: "Meena Rajan",  dob: "1988-09-03", nakshatra: "Pushya",  gotram: "Kashyapa" },
      { name: "Dev Rajan",    dob: "2010-01-22", nakshatra: "Mrigasira", gotram: "Kashyapa" },
    ],
  };

  return (
    <AdminPageShell title={mockBooking.ref} sub={`${mockBooking.service} · ${mockBooking.date}`}
      action={
        <>
          <button className="admin-btn-outline">Download Receipt</button>
          <button className="admin-btn-destructive">Cancel Booking</button>
          {mockBooking.status === "pending_approval" && <button className="admin-btn-primary">Approve</button>}
        </>
      }>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", flexWrap: "wrap" }}>
        {/* Booking details */}
        <div className="admin-card">
          <h3 style={{ fontSize: "14px", fontWeight: 600, color: "var(--admin-ink)", marginBottom: "12px" }}>Booking Details</h3>
          {[
            ["Service",    mockBooking.service],
            ["Date",       mockBooking.date],
            ["Session",    mockBooking.session],
            ["Status",     mockBooking.status],
            ["Amount",     `₹${mockBooking.amount.toLocaleString("en-IN")}`],
            ["Payment ID", mockBooking.payment_id],
            ["Created",    mockBooking.created_at],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid var(--admin-hairline)" }}>
              <span style={{ fontSize: "13px", color: "var(--admin-mid)" }}>{k}</span>
              <span style={{ fontSize: "13px", color: "var(--admin-ink)", fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Devotee */}
        <div className="admin-card">
          <h3 style={{ fontSize: "14px", fontWeight: 600, color: "var(--admin-ink)", marginBottom: "12px" }}>Devotee</h3>
          {[
            ["Name",  mockBooking.user.name],
            ["Email", mockBooking.user.email],
            ["Phone", mockBooking.user.phone],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid var(--admin-hairline)" }}>
              <span style={{ fontSize: "13px", color: "var(--admin-mid)" }}>{k}</span>
              <span style={{ fontSize: "13px", color: "var(--admin-ink)", fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Persons */}
        <div className="admin-card" style={{ gridColumn: "span 2" }}>
          <h3 style={{ fontSize: "14px", fontWeight: 600, color: "var(--admin-ink)", marginBottom: "12px" }}>
            Participating Persons ({mockBooking.persons.length})
          </h3>
          <table className="admin-table">
            <thead><tr><th>#</th><th>Name</th><th>Date of Birth</th><th>Nakshatra</th><th>Gotram</th></tr></thead>
            <tbody>
              {mockBooking.persons.map((p, i) => (
                <tr key={i}>
                  <td style={{ color: "var(--admin-mid)", fontFamily: "monospace" }}>{i + 1}</td>
                  <td style={{ fontWeight: 500 }}>{p.name}</td>
                  <td>{p.dob}</td>
                  <td>{p.nakshatra}</td>
                  <td>{p.gotram}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ marginTop: "8px" }}>
        <Link href="/admin/bookings" style={{ fontSize: "13px", color: "var(--admin-mid)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}>
          ← Back to bookings
        </Link>
      </div>
    </AdminPageShell>
  );
}
