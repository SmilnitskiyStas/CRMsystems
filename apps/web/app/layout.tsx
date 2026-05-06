import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://crm-systems.example.com"),
  title: {
    default: "CRM_Systems",
    template: "%s | CRM_Systems",
  },
  description:
    "Retail inventory, batch expiry control, Telegram workflows, and action tracking for stores.",
  openGraph: {
    title: "CRM_Systems",
    description:
      "Internal retail operations CRM for product intake, expiry risk monitoring, batch tracking, and store accountability.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
