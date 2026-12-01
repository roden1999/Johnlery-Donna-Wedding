import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Johnlery & Dona | Our Wedding",
  description: "Join Johnlery Ramos and Dona Maala for their civil wedding at the Municipality of Mabini on December 18, 2026 at 9:00 AM, followed by a reception at Nik-Nik Pizza Hauz & Kitchenette (2nd floor).",
  openGraph: {
    title: "Johnlery & Dona | Our Wedding",
    description: "December 18, 2026 · 9:00 AM · Municipality of Mabini · Reception at Nik-Nik Pizza Hauz & Kitchenette, 2nd floor",
    type: "website",
    images: ["/images/johnlery-donna/11-bouquet-embrace.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="gate-closed">
      <body>
        <noscript>
          <style>{".gate{display:none!important}html.gate-closed,html.gate-closed body{overflow:auto!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
