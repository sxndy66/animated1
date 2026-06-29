import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Augraduate — AU Performance Hub", template: "%s — Augraduate" },
  description: "Secure Anna University student performance hub for CGPA, arrears, attendance, notes, and AU alerts.",
  applicationName: "Augraduate",
  manifest: "/manifest.json",
  icons: { icon: "/icons/icon-192.svg", apple: "/icons/icon-192.svg" },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Augraduate" }
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
