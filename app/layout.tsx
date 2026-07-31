import type { Metadata } from "next";
import "./globals.css";
import { AuthExpiredListener } from "@/components/AuthExpiredListener";

export const metadata: Metadata = {
  title: "Sri Manakula Vinayagar Devasthanam — Puducherry",
  description:
    "Book sacred services, make donations via E-Undiyal, and experience the divine heritage of Sri Manakula Vinayagar Temple, Puducherry.",
  keywords: [
    "Manakula Vinayagar",
    "Temple Booking",
    "Puducherry Temple",
    "Ganesha",
    "E-Undiyal",
    "Abishegam",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ta-IN" className="dark">
      <body
        className={`font-body bg-bg-deep text-ivory antialiased overflow-x-hidden`}
      >
        {/* Global auth expiration handler */}
        <AuthExpiredListener />
        {children}
      </body>
    </html>
  );
}
