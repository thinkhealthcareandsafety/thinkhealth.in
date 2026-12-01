import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { organizationLd, websiteLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Header from "@/components/Header";
import Assistant from "@/components/Assistant";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

// Geist: a precise, modern grotesk. Kept on the existing --font-manrope variable so every style picks it up.
const manrope = Geist({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Think Health | CPR, AED & First Aid Training in India", template: "%s | Think Health" },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = { themeColor: "#060b16", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={manrope.variable}>
      <body>
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Assistant />
      </body>
    </html>
  );
}
