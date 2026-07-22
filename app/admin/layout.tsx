import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./admin.css";
import AdminShell from "./_components/AdminShell";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SMVD Admin Portal",
  description: "Sri Manakula Vinayagar Devasthanam — Administration Portal",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`admin-root ${inter.className}`} style={{ margin: 0, minHeight: "100vh" }}>
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}
