import { absolute, sections, entries } from "@/lib/content";
export default function sitemap() {
  return [
    "/",
    "/about",
    "/rss",
    ...sections.map((s) => "/" + s),
    ...sections.flatMap((s) => entries(s, false).map((e) => e.url)),
  ].map((path) => ({ url: absolute(path) }));
}
