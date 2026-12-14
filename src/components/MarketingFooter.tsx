import { site } from "@/config/site";

export function MarketingFooter() {
  return (
    <footer className="cinthara-footer">
      <div className="cinthara-footer-inner">
        <strong>{site.brand}</strong>
        <p>{site.oneLiner}</p>
        <nav aria-label="Footer">
          <a href="/product">Product</a>
          <a href="/team">Team</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms</a>
          <a href="/login">Log in</a>
          <a href="/signup">Sign up</a>
        </nav>
        <p>
          {site.city}, {site.country} · {site.email}
        </p>
        <p>
          {site.founders[0].name} · {site.founders[0].url}
          <br />
          {site.founders[1].name} · {site.founders[1].url}
        </p>
        <p>
          CAC registration {site.registration} is {site.registrationLabel}. It is not a certificate.
        </p>
        <p>{site.copyright}</p>
      </div>
    </footer>
  );
}
