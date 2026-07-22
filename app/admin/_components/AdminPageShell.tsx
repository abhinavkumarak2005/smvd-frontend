"use client";

// ─── Reusable page shell for admin pages ─────────────────────────────────────
export default function AdminPageShell({
  title, sub, children, action,
}: {
  title: string;
  sub?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h1 className="admin-section-title">{title}</h1>
          {sub && <p className="admin-section-sub">{sub}</p>}
        </div>
        {action && <div style={{ display: "flex", gap: "8px" }}>{action}</div>}
      </div>
      {children}
    </div>
  );
}
