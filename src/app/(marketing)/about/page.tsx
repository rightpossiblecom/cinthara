import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: site.mission,
  alternates: { canonical: `${site.url}/about` },
};

export default function AboutPage() {
  return (
    <Doc title="About" lede={site.mission}>
      <p>{site.oneLiner}</p>
      <p>
        {site.legalName} is based in {site.city}, {site.country}. The studio opened in {site.founded}.{" "}
        {site.founders[0].name} is the founder. {site.founders[1].name} is the co-founder.
      </p>
      <p>
        <a href={site.founders[0].url}>{site.founders[0].url}</a>
      </p>
      <p>
        <a href={site.founders[1].url}>{site.founders[1].url}</a>
      </p>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <p>
        CAC registration {site.registration} is {site.registrationLabel}. It is not a certificate.
      </p>
    </Doc>
  );
}
