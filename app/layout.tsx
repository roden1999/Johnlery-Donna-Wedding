import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Johnlery & Donna | Our Wedding",
  description: "Join Johnlery Del Mundo Ramos and Donna Castillo Maala for their civil wedding at the Municipality of Mabini on December 18, 2026 at 9:00 AM, followed by a reception at Nik Nik Mabini.",
  openGraph: {
    title: "Johnlery & Donna | Our Wedding",
    description: "December 18, 2026 · 9:00 AM · Municipality of Mabini · Reception at Nik Nik Mabini",
    type: "website",
    images: ["/images/johnlery-donna/11-bouquet-embrace.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
