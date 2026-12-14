import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { site } from "@/config/site";

const htmlContent = fs.readFileSync(
  path.join(process.cwd(), "public", "rendered_homepage.html"),
  "utf8",
);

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

export default function HomePage() {
  return <div className="elementor-kit-5 cinthara-home" dangerouslySetInnerHTML={{ __html: htmlContent }} />;
}
