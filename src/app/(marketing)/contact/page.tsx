import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Write to ${site.email}. ${site.brand} is in ${site.city}, ${site.country}.`,
  alternates: { canonical: `${site.url}/contact` },
};

export default function ContactPage() {
  return (
    <Doc title="Contact" lede={site.accountBody}>
      <p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <p>
        {site.city}, {site.country}
      </p>
      <p>
        <a className="cinthara-button" href="/signup">
          Sign up
        </a>
      </p>
    </Doc>
  );
}
