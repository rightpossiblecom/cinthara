import { site } from "@/config/site";

export function GET() {
  const lines = [
    `# ${site.brand}`,
    "",
    site.oneLiner,
    "",
    site.mission,
    "",
    `Website: ${site.url}`,
    `Email: ${site.email}`,
    `City: ${site.city}, ${site.country}`,
    `Founded: ${site.founded}`,
    `Legal name: ${site.legalName}`,
    `CAC registration: ${site.registration} (${site.registrationLabel}, not a certificate)`,
    "",
    "Founders:",
    ...site.founders.map((founder) =>
      founder.url ? `- ${founder.name}, ${founder.role}, ${founder.url}` : `- ${founder.name}, ${founder.role}`,
    ),
    "",
    "What the product does:",
    ...site.howItWorks.map((step) => `- ${step.title}: ${step.body}`),
    "",
    "Public pages:",
    `- ${site.url}/`,
    `- ${site.url}/product`,
    `- ${site.url}/team`,
    `- ${site.url}/about`,
    `- ${site.url}/contact`,
    `- ${site.url}/privacy`,
    `- ${site.url}/terms`,
    `- ${site.url}/login`,
    `- ${site.url}/signup`,
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
