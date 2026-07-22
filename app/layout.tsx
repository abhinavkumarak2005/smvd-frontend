import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AuthExpiredListener } from "@/components/AuthExpiredListener";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jb-mono",
  display: "swap",
});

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
        className={`${inter.variable} ${cormorant.variable} ${jbMono.variable} font-body bg-bg-deep text-ivory antialiased overflow-x-hidden`}
      >
        {/* Global auth expiration handler */}
        <AuthExpiredListener />
        {children}
      </body>
    </html>
  );
}
