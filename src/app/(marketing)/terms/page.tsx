import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms for using the ${site.brand} site and requesting a clinic account.`,
  alternates: { canonical: `${site.url}/terms` },
};

export default function TermsPage() {
  return (
    <Doc title="Terms" lede={`${site.legalName} · ${site.city}, ${site.country}`}>
      {site.terms.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </Doc>
  );
}
