import { Analytics } from "@vercel/analytics/next"
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Firstlane | Leave early, get paid",
  description: "Join the Bengaluru waitlist for off-peak commute rewards.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}<Analytics/></body>
    </html>
  );
}
