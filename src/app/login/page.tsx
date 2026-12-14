import type { Metadata } from "next";
import { LoginForm } from "@/components/AccountForms";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Log in",
  description: `Log in to ${site.brand}.`,
  alternates: { canonical: `${site.url}/login` },
};

export default function LoginPage() {
  return <LoginForm />;
}
