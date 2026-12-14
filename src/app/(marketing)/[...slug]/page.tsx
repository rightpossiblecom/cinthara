import { Suspense } from "react";
import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { copyForSlug, publicPaths, site } from "@/config/site";

const reserved = new Set(["product", "team", "about", "contact", "privacy", "terms", "login", "signup"]);

export function generateStaticParams() {
  return publicPaths()
    .map((path) => path.replace(/^\//, ""))
    .filter((slug) => slug && !slug.includes("/") && !reserved.has(slug))
    .map((slug) => ({ slug: [slug] }));
}

type Props = PageProps<"/[...slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const copy = copyForSlug(slug.join("/"));
  return {
    title: copy.title,
    description: copy.paragraphs[0],
    alternates: { canonical: `${site.url}/${slug.join("/")}` },
  };
}

export default function SlugPage({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <SlugBody params={params} />
    </Suspense>
  );
}

async function SlugBody({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const copy = copyForSlug(slug.join("/"));
  return (
    <Doc title={copy.title}>
      {copy.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p>
        <a className="cinthara-button" href="/signup">
          Sign up
        </a>
      </p>
    </Doc>
  );
}
