"use client";

import { FormEvent, useState } from "react";
import { site } from "@/config/site";

export function LoginForm() {
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "").trim();
    if (!email || !password) {
      setMessage("Enter your email and password.");
      return;
    }
    try {
      localStorage.removeItem("cinthara.session");
      sessionStorage.removeItem("cinthara.session");
    } catch {
      /* storage can be blocked */
    }
    setMessage("Your account is still under review, so you can't sign in yet.");
  }

  return (
    <main className="cinthara-account">
      <div className="cinthara-card">
        <a href="/">
          <img src="/logo-dark.svg" alt={site.brand} />
        </a>
        <h1>Log in</h1>
        <p>Use the email and password from your clinic account.</p>
        <form onSubmit={onSubmit}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="username" />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" />
          <button type="submit">Log in</button>
        </form>
        {message ? <p className="notice">{message}</p> : null}
        <footer>
          <a href="/signup">Sign up</a>
          <p>
            {site.city}, {site.country} · <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </footer>
      </div>
    </main>
  );
}

export function SignupForm() {
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "").trim();
    if (!email || !password) {
      setMessage("Enter your email and password.");
      return;
    }
    setMessage("Thank you for signing up. We are reviewing your account.");
  }

  return (
    <main className="cinthara-account">
      <div className="cinthara-card">
        <a href="/">
          <img src="/logo-dark.svg" alt={site.brand} />
        </a>
        <h1>Sign up</h1>
        <p>{site.accountBody}</p>
        <form onSubmit={onSubmit}>
          <label htmlFor="clinic">Clinic</label>
          <input id="clinic" name="clinic" type="text" autoComplete="organization" />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" />
          <button type="submit">Sign up</button>
        </form>
        {message ? <p className="notice">{message}</p> : null}
        <footer>
          <a href="/login">Log in</a>
          <p>
            {site.city}, {site.country} · <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </footer>
      </div>
    </main>
  );
}
