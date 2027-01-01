import { absolute, entries } from "@/lib/content";
import site from "@/content/site.json";
export const dynamic = "force-static";
function escapeXml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
export function GET() {
  const title = escapeXml(site.name) + " — Essays";
  const link = escapeXml(absolute("/essays"));
  const icon = escapeXml(absolute("/feed-icon.png"));
  const items = entries("essays", false)
    .filter((e) => e.status === "published")
    .map(
      (e) =>
        `<item><title>${escapeXml(e.title)}</title><link>${absolute(e.url)}</link><guid>${absolute(e.url)}</guid><description>${escapeXml(e.description || e.subtitle || "")}</description><pubDate>${new Date(e.date!).toUTCString()}</pubDate></item>`,
    )
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${title}</title><link>${link}</link><image><url>${icon}</url><title>${title}</title><link>${link}</link><width>144</width><height>144</height></image><description>${escapeXml(site.sections.essays)}</description>${items}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
