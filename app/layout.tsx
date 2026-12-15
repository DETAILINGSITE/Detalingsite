import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";
import { business } from "@/config/business";
import { Analytics } from "@/components/analytics/analytics";
import "./globals.css";

/** Display family: tall condensed all-caps headings (Fixonic look). Single weight. */
const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-bebas",
  preload: true,
});

/** Body / UI family. */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${business.name} — Premium Mobile Car Detailing`, template: `%s | ${business.name}` },
  description: business.description,
  applicationName: business.name,
  openGraph: { type: "website", siteName: business.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable}`} style={{ "--brand": business.colors.brand } as CSSProperties}>
      <body className="min-h-dvh">
        <div aria-hidden="true" className="grain" />
        <a
          href="#main"
          className="sr-only fixed top-3 left-3 z-[200] bg-[var(--brand)] px-4 py-3 font-semibold text-white focus:not-sr-only"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
