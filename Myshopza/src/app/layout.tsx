import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree, JetBrains_Mono } from "next/font/google";
import { headers } from "next/headers";
import { TEST_LINK_BASE } from "@/lib/test-link";
import "./globals.css";

// Self-hosted at build time by next/font, so the strict CSP (font-src 'self') still holds.
const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-bricolage", display: "swap" });
const sans = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-figtree", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: { default: "MyShopza — Sell anything. Customize everything.", template: "%s · MyShopza" },
  description:
    "Sell anything with MyShopza, from fashion and electronics to medicines and groceries. Your own categories, banners and rules, in a store that's all yours.",
  // Keep the team's test link out of search results.
  ...(TEST_LINK_BASE && { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Reading the request headers renders every page per request, so Next applies the CSP nonce (src/proxy.ts).
  // The test link is made of ready-made files, so it has no request to read.
  if (!TEST_LINK_BASE) await headers();
  return (
    <html lang="en-SG" className={`scroll-smooth ${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
