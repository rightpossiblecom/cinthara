import fs from "fs";
import path from "path";

let cached: Promise<string> | undefined;

export function capturedHomepageHtml(): Promise<string> {
  if (!cached) cached = load();
  return cached;
}

async function load(): Promise<string> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = getCloudflareContext();
    const assets = env.ASSETS as { fetch: (input: string) => Promise<Response> } | undefined;
    if (assets) {
      const response = await assets.fetch("https://cinthara.site/rendered_homepage.html");
      if (response.ok) return await response.text();
    }
  } catch {
    // Local Next.js and the production build read the file from disk.
  }
  return fs.readFileSync(path.join(process.cwd(), "public", "rendered_homepage.html"), "utf8");
}
