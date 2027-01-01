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
  const items = entries("essays", false)
    .map(
      (e) =>
        `<item><title>${e.status === "example" ? "[Example] " : ""}${escapeXml(e.title)}</title><link>${absolute(e.url)}</link><guid>${absolute(e.url)}</guid><description>${escapeXml(e.description || e.subtitle || "")}</description><pubDate>${new Date(e.date!).toUTCString()}</pubDate></item>`,
    )
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(site.name)} — Essays</title><link>${absolute("/essays")}</link><description>${escapeXml(site.sections.essays)}</description>${items}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
