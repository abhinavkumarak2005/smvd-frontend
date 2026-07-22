"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

// Breadcrumb label map
const LABELS: Record<string, string> = {
  admin: "Dashboard",
  bookings: "Bookings",
  calendar: "Calendar",
  inventory: "Inventory",
  donations: "Donations",
  notices: "Notices",
  reports: "Reports",
  users: "Users",
  services: "Services",
  "conflict-rules": "Conflict Rules",
  login: "Login",
};

export default function AdminHeader() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean); // e.g. ["admin", "bookings", "abc-uuid"]

  return (
    <header style={{
      height: 56,
      borderBottom: "1px solid var(--admin-hairline)",
      background: "var(--admin-paper)",
      display: "flex",
      alignItems: "center",
      padding: "0 32px",
      gap: 8,
      flexShrink: 0,
    }}>
      {/* Breadcrumb */}
      <nav style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {segments.map((seg, i) => {
          const href = "/" + segments.slice(0, i + 1).join("/");
          const label = LABELS[seg] ?? seg;
          const isLast = i === segments.length - 1;

          return (
            <span key={href} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {i > 0 && (
                <svg style={{ width: 14, height: 14, color: "#d4d4d4" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              )}
              {isLast ? (
                <span style={{ fontSize: 14, fontWeight: 500, color: "var(--admin-ink)" }}>{label}</span>
              ) : (
                <Link href={href} style={{ fontSize: 14, color: "var(--admin-mid)", textDecoration: "none" }}>
                  {label}
                </Link>
              )}
            </span>
          );
        })}
      </nav>

      {/* Right — Back to main site link */}
      <div style={{ marginLeft: "auto" }}>
        <Link href="/" style={{ fontSize: 12, color: "var(--admin-mid)", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
          <svg style={{ width: 12, height: 12 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to temple site
        </Link>
      </div>
    </header>
  );
}
