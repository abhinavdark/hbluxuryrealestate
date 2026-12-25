import type { Metadata, Viewport } from "next";
import "./globals.css";
import { COMPANY, SITE_URL } from "@/lib/company";

export const viewport: Viewport = {
  themeColor: "#11100e",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.name} — Prime Portuguese Residences`,
    template: `%s · ${COMPANY.name}`,
  },
  description:
    "HB Luxury Real Estate (AMI 18333) represents prime villas, penthouses, historic quintas and investment assets across Sintra, Cascais, Estoril, Lisbon, Ericeira, Costa do Alentejo and the Algarve.",
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-chalk text-obsidian antialiased">
        {children}
      </body>
    </html>
  );
}
