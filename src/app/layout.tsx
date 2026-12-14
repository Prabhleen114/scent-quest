import type { Metadata } from "next";
import { Fraunces, Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "700"],
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-quest-serif",
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Scent Quest Studio — Custom Craft Kit Builder | Ekora Bazaar",
  description:
    "Build your custom candle, soap, or perfume kit with calibrated bases, skin-safe fragrances, pigments, and batch math powered by Ekora Bazaar.",
  alternates: {
    canonical: "https://quest.ekorabazaar.in",
  },
  openGraph: {
    title: "Scent Quest Studio — Custom Craft Kit Builder",
    description:
      "Build your custom candle, soap, or perfume kit with calibrated bases, fragrances, pigments, and instant batch math.",
    url: "https://quest.ekorabazaar.in",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lato.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-brand-bg text-brand-charcoal antialiased">{children}</body>
    </html>
  );
}
