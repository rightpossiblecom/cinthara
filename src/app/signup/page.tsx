import type { Metadata } from "next";
import { SignupForm } from "@/components/AccountForms";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Sign up",
  description: site.accountBody,
  alternates: { canonical: `${site.url}/signup` },
};

export default function SignupPage() {
  return <SignupForm />;
}
