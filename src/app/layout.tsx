import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import { DESCRIPTION, SITE_URL } from "@/lib/site";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], weight: "500", variable: "--font-newsreader" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ETERNITY: Ideas deserve experiments", template: "%s | ETERNITY" },
  description: DESCRIPTION,
  openGraph: { siteName: "ETERNITY", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f8f4ee" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="flex min-h-svh flex-col">
        <a href="#main" className="sr-only z-30 bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
