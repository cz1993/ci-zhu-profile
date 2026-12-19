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

// Resolve the preference before the browser paints any themed content.
const themeScript = `(() => {
  let theme;
  try { theme = localStorage.getItem("cz-theme"); } catch {}
  if (theme !== "light" && theme !== "dark") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href="/mark.svg" type="image/svg+xml" />
      </head>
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
