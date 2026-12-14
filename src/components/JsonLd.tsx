import { site } from "@/config/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    url: site.url,
    email: site.email,
    foundingDate: site.founded,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressCountry: "NG",
    },
    founder: site.founders.map((founder) => ({
      "@type": "Person",
      name: founder.name,
      url: founder.url,
      jobTitle: founder.role,
    })),
    sameAs: site.founders.map((founder) => founder.url),
    description: site.oneLiner,
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
