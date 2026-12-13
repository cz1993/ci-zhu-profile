import type { Metadata } from "next";
import { Barlow_Condensed, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { seo } from "@/content/site";

const siteUrl = new URL("https://ci-zhu.com");

const display = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const sans = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: seo.title,
    template: "%s — Ci Zhu",
  },
  description:
    seo.description,
  openGraph: {
    title: seo.socialTitle,
    description: seo.socialDescription,
    type: "website",
    siteName: "Ci Zhu",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Ci Zhu — Build systems. Ship intelligence." }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.socialTitle,
    description: seo.socialDescription,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
