import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Product",
  description: site.oneLiner,
  alternates: { canonical: `${site.url}/product` },
};

export default function ProductPage() {
  return (
    <Doc title="Product" lede={site.oneLiner}>
      <h2>What Cinthara is</h2>
      <p>{site.mission}</p>
      <p>
        {site.brand} is a voice agent for clinics. It phones patients. It does not practice medicine.
      </p>

      <h2>The problem</h2>
      {site.problems.map((item) => (
        <section key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </section>
      ))}

      <h2>Who it is for</h2>
      <p>{site.audience}</p>
      {site.audiences.map((item) => (
        <section key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </section>
      ))}

      <h2>How it works</h2>
      <ol>
        {site.howItWorks.map((step) => (
          <li key={step.title}>
            <strong>{step.title}.</strong> {step.body}
          </li>
        ))}
      </ol>

      <h2>The path of one call</h2>
      <ol>
        {site.pipeline.map((step) => (
          <li key={step.title}>
            <strong>{step.title}.</strong> {step.body}
          </li>
        ))}
      </ol>

      <h2>What a clinic can run</h2>
      {site.features.map((item) => (
        <section key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </section>
      ))}
      <ul>
        {site.capabilities.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Where the work stands</h2>
      <ul className="cinthara-stats">
        {site.stats.map((stat) => (
          <li key={stat.label}>
            <strong>{stat.value}</strong>
            {stat.label}
          </li>
        ))}
      </ul>

      <div className="cinthara-media">
        <img src="/product/call-list.svg" alt="A clinic day list of scheduling calls" />
        <img src="/product/script-review.svg" alt="A script waiting for a clinician to accept it" />
        <img src="/product/handoff-note.svg" alt="A follow-up note handed back to a clinician" />
      </div>

      <div className="cinthara-pending">
        <p>
          CAC registration {site.registration} is {site.registrationLabel}. This is not a certificate.
        </p>
        <p>
          {site.city}, {site.country} · {site.email}
        </p>
      </div>

      <p>
        <a className="cinthara-button" href="/signup">
          Sign up
        </a>
      </p>
    </Doc>
  );
}
