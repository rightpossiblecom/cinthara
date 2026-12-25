import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { MenuBehavior } from "@/components/MenuBehavior";
import { site } from "@/config/site";
import "./globals.css";
import "@/styles/reference.css";
import "@/styles/overrides.css";

const title = `${site.brand} — ${site.heroTitle}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.brand}` },
  description: site.oneLiner,
  applicationName: site.brand,
  authors: site.founders.map((founder) =>
    founder.url ? { name: founder.name, url: founder.url } : { name: founder.name },
  ),
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: site.oneLiner,
    url: site.url,
    siteName: site.brand,
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description: site.oneLiner,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <JsonLd />
        <MenuBehavior />
        {children}
      </body>
    </html>
  );
}
