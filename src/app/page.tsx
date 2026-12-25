import type { Metadata } from "next";
import { site } from "@/config/site";
import { capturedHomepageHtml } from "@/lib/captured-homepage";

export const metadata: Metadata = {
  title: { absolute: `${site.brand} — ${site.heroTitle}` },
  description: site.oneLiner,
  alternates: { canonical: site.url },
  openGraph: {
    title: `${site.brand} — ${site.heroTitle}`,
    description: site.oneLiner,
    url: site.url,
    siteName: site.brand,
    type: "website",
  },
};

export default async function HomePage() {
  const htmlContent = await capturedHomepageHtml();
  return <div className="elementor-kit-5 cinthara-home" dangerouslySetInnerHTML={{ __html: htmlContent }} />;
}
