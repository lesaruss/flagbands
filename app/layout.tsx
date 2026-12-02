import type { Metadata } from "next";
import Script from "next/script";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { CartProvider } from "../lib/cart-context";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Flag Bands | Wear Your Flag. Find Your People.", template: "%s | Flag Bands" },
  description: "Handcrafted wearable accessories that let you represent your nationality, culture, heritage, and community.",
  openGraph: {
    title: "Flag Bands | Wear Your Flag. Find Your People.",
    description: "Handcrafted wearable accessories that let you represent your nationality, culture, heritage, and community.",
    siteName: "Flag Bands",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={montserrat.className}>
        <CartProvider>{children}</CartProvider>
        {/* 2026-12-02: GA4 (G-4RT7YDWSXR) through /analytics.js, the LESARUSS measurement standard (canon-analytics-standard v2):
            consent by region, Global Privacy Control, Your privacy choices on /policies#choices. Google Analytics only, no pixel. */}
        <Script src="/analytics.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
