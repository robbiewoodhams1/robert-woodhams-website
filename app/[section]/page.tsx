import { notFound } from "next/navigation";
import site from "@/content/site.json";
import {
  sections,
  entries,
  label,
  metadata,
  type Section,
} from "@/lib/content";
import { Filter } from "../filter";
import { Row } from "../row";
export const dynamicParams = false;
export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}
type Props = { params: Promise<{ section: Section }> };
export async function generateMetadata({ params }: Props) {
  const { section } = await params;
  return metadata(label(section), "/" + section, site.sections[section]);
}
export default async function Archive({ params }: Props) {
  const { section } = await params;
  if (!sections.includes(section)) notFound();
  const list = entries(section);
  const items = list.map((e) => {
    const facets: Record<string, string[]> = {};
    if (section === "library") {
      facets.statuses = e.reading ? [e.reading] : [];
      facets.authors = e.author ? [e.author] : [];
      facets.subjects = [e.category];
    } else {
      facets[section === "literature" ? "forms" : "categories"] = [e.category];
      facets.tags = e.tags;
    }
    return {
      text: [
        e.title,
        e.category,
        e.author,
        e.subtitle,
        e.description,
        ...e.tags,
        e.body,
      ]
        .join(" ")
        .toLowerCase(),
      facets,
    };
  });
  return (
    <section className="archive">
      <h1>{label(section)}</h1>
      <p>{site.sections[section]}</p>
      {items.length ? (
        <Filter key={section} section={section} items={items}>
          {list.map((e) => (
            <Row key={e.slug} entry={e} />
          ))}
        </Filter>
      ) : (
        <p className="empty">
          {
            {
              library: "No books recorded yet.",
              literature: "No literary works published yet.",
              essays: "No essays published yet.",
              projects: "No projects listed yet.",
            }[section]
          }
        </p>
      )}
    </section>
  );
}
