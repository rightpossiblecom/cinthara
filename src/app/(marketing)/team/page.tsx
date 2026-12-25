import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Team",
  description: `${site.founders.map((founder) => founder.name).join(" and ")} are building ${site.brand} in ${site.city}.`,
  alternates: { canonical: `${site.url}/team` },
};

export default function TeamPage() {
  return (
    <Doc title="Team" lede={`${site.brand} is built in ${site.city}, ${site.country}.`}>
      <ul className="cinthara-team">
        {site.founders.map((founder) => (
          <li key={founder.name}>
            <strong>{founder.name}</strong>
            <p>{founder.role}</p>
            {founder.url ? (
              <p>
                <a href={founder.url}>{founder.url}</a>
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      <p>
        Write to <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </Doc>
  );
}
