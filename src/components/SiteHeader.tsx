import { capturedHomepageHtml } from "@/lib/captured-homepage";

function extractHeader(html: string) {
  const header = html.match(/<header\b[\s\S]*?<\/header>/i);
  return header ? header[0] : "";
}

export async function SiteHeader() {
  const html = await capturedHomepageHtml();
  return (
    <div className="elementor-kit-5 site-chrome-slot" dangerouslySetInnerHTML={{ __html: extractHeader(html) }} />
  );
}
