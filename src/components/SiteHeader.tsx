import fs from "fs";
import path from "path";

function extractHeader(html: string) {
  const header = html.match(/<header\b[\s\S]*?<\/header>/i);
  return header ? header[0] : "";
}

const chrome = extractHeader(
  fs.readFileSync(path.join(process.cwd(), "public", "rendered_homepage.html"), "utf8"),
);

export function SiteHeader() {
  return (
    <div className="elementor-kit-5 site-chrome-slot" dangerouslySetInnerHTML={{ __html: chrome }} />
  );
}
