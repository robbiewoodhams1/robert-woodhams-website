import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import site from "@/content/site.json";

export const base = new URL(process.env.SITE_URL || "http://localhost:3000");
export const absolute = (url: string) => new URL(url, base).href;
export const sections = Object.keys(site.sections) as Section[];
export type Section = keyof typeof site.sections;
export const examples =
  process.env.NODE_ENV === "development" && process.env.SHOW_EXAMPLES !== "0";
export const preview =
  process.env.NODE_ENV === "development" && process.env.PREVIEW_DRAFTS === "1";
export const label = (s: string) => s[0].toUpperCase() + s.slice(1);
export function metadata(
  title: string,
  url: string,
  description = site.intro,
  cover?: string,
) {
  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": "/rss.xml" },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      images: [
        cover ||
          (url === "/essays" || url === "/rss"
            ? "/feed-icon.png"
            : "/images/downs.png"),
      ],
    },
  };
}
type Fields = {
  title: string;
  status: "draft" | "published" | "example";
  category: string;
  subtitle?: string;
  description?: string;
  date?: string;
  updated?: string;
  tags?: string[];
  featured?: boolean;
  toc?: boolean;
  references?: string[];
  note?: string;
  cover?: string;
  alt?: string;
  caption?: string;
  credit?: string;
  source?: string;
  author?: string;
  year?: number;
  reading?: string;
  started?: string;
  completed?: string;
  related?: string[];
  stage?: string;
  technologies?: string[];
  link?: string;
};
export function entries(section: Section, includeDrafts = preview) {
  const dir = path.join(process.cwd(), "content", section);
  const seen = new Set<string>();
  return fs
    .readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file))
    .flatMap((file) => {
      const slug = file.split(".")[0];
      const match = fs
        .readFileSync(path.join(dir, file), "utf8")
        .replaceAll("\r\n", "\n")
        .match(/^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/);
      if (!match) throw Error("Missing front matter in " + file);
      const f = parse(match[1]) as Fields;
      if (
        f.status !== "published" &&
        !(examples && f.status === "example") &&
        !(includeDrafts && preview && f.status === "draft")
      )
        return [];
      if (
        !/^[a-z0-9-]+\.mdx?$/.test(file) ||
        seen.has(slug) ||
        !f.title ||
        !f.category ||
        (f.cover && !f.alt)
      )
        throw Error("Check slug, title, category and image alt in " + file);
      seen.add(slug);
      const body = match[2].trimEnd();
      if (
        f.status === "published" &&
        ["essays", "literature"].includes(section) &&
        (!body.trim() || !f.date || isNaN(Date.parse(f.date)))
      )
        throw Error("Missing body or date in " + file);
      const words = (
        body
          .replace(/!\[.*?\]\(.*?\)/g, "")
          .replace(/\]\([^)]+\)|<[^>]+>/g, "")
          .match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || []
      ).length;
      return [
        {
          ...f,
          link:
            section === "projects" && slug === "woodhams-software"
              ? site.softwareUrl
              : f.link,
          section,
          slug,
          url: "/" + section + "/" + slug,
          mdx: file.endsWith(".mdx"),
          body,
          words,
          minutes: Math.ceil(words / 220),
          tags: f.tags || [],
        },
      ];
    })
    .sort(
      (a, b) =>
        (b.date || "").localeCompare(a.date || "") ||
        a.title.localeCompare(b.title),
    );
}
export type Entry = ReturnType<typeof entries>[number];
export function date(value?: string) {
  return (
    value &&
    new Date(value).toLocaleDateString("en-GB", {
      dateStyle: "long",
      timeZone: "UTC",
    })
  );
}
