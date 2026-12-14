import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.brand} handles information sent to ${site.email}.`,
  alternates: { canonical: `${site.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <Doc title="Privacy Policy" lede={`${site.legalName} · ${site.city}, ${site.country}`}>
      {site.privacy.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </Doc>
  );
}
