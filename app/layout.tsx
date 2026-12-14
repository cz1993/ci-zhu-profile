import type { Metadata } from "next";
import { profile, seo } from "@/content/site";
import { Header } from "./header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.links.website),
  title: { default: seo.title, template: "%s — Ci Zhu" },
  description: seo.description,
  authors: [{ name: profile.name, url: profile.links.website }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <head><link rel="icon" href="/mark.svg" type="image/svg+xml" /></head>
      <body id="top">
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        {children}
        <footer className="container">
          <span>© 2026 Ci Zhu</span>
          <a href={profile.links.linkedin}>LinkedIn</a>
          <a href={profile.links.github}>GitHub</a>
          <a href="#top">Back to top</a>
        </footer>
      </body>
    </html>
  );
}
