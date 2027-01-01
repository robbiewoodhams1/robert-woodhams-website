import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import site from "@/content/site.json";
import {
  absolute,
  date,
  entries,
  label,
  metadata,
  sections,
  type Section,
} from "@/lib/content";
import { Progress } from "../../controls";
import { Row } from "../../row";

export function generateStaticParams() {
  return sections.flatMap((section) =>
    entries(section).map(({ slug }) => ({ section, slug })),
  );
}
type Props = { params: Promise<{ section: Section; slug: string }> };
async function lookup({ params }: Props) {
  const { section, slug } = await params;
  if (!sections.includes(section)) notFound();
  const list = entries(section);
  const index = list.findIndex((e) => e.slug === slug);
  if (index < 0) notFound();
  return { e: list[index], list, index, section };
}
export async function generateMetadata(props: Props) {
  const { e } = await lookup(props);
  const meta = metadata(e.title, e.url, e.description || e.subtitle, e.cover);
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      ...(e.status !== "example" && e.date
        ? {
            type: "article",
            publishedTime: e.date,
            modifiedTime: e.updated,
            authors: [site.name],
          }
        : {}),
    },
  };
}
function Plate({
  src,
  alt,
  caption,
  credit,
  source,
}: {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  source?: string;
}) {
  return (
    <figure>
      <Image
        width={1200}
        height={800}
        sizes="(max-width:760px) 94vw, 720px"
        src={src}
        alt={alt}
      />
      <figcaption>
        {caption} {source ? <a href={source}>{credit || "Source"}</a> : credit}
      </figcaption>
    </figure>
  );
}
export default async function Reader(props: Props) {
  const { e, list, index, section } = await lookup(props);
  const writing = section === "essays" || section === "literature";
  const headings: { id: string; text: string }[] = [];
  const { default: Body } = await evaluate(e.body, {
    ...runtime,
    format: e.mdx ? "mdx" : "md",
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      () => (tree) => {
        for (const node of tree.children)
          if (node.type === "element" && node.tagName === "h2")
            headings.push({
              id: String(node.properties.id),
              text: node.children
                .map((c: { type: string; value?: string }) =>
                  c.type === "text" ? c.value : "",
                )
                .join(""),
            });
      },
    ],
  });
  const related = entries("essays")
    .filter(
      (a) =>
        a.url !== e.url &&
        (e.related?.includes(a.slug) ||
          (section === "essays" &&
            (a.category === e.category ||
              a.tags.some((t) => e.tags.includes(t))))),
    )
    .slice(0, 3);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: e.title,
    description: e.description,
    url: absolute(e.url),
    author: { "@type": "Person", name: site.name },
    datePublished: e.date,
    dateModified: e.updated || e.date,
    wordCount: e.words,
    image: e.cover && absolute(e.cover),
  };
  return (
    <article>
      {writing && (
        <>
          <Progress />
          {e.status !== "example" && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(schema).replaceAll("<", "\\u003c"),
              }}
            />
          )}
        </>
      )}
      <small>
        <Link href={"/" + section}>{label(section)}</Link> / {e.category}{" "}
        {e.status === "draft" && "· Draft"}
        {e.status === "example" && "· Example"}
      </small>
      <h1>{e.title}</h1>
      {e.subtitle && <p className="subtitle">{e.subtitle}</p>}
      <small>
        {[
          writing && e.status !== "example" ? site.name : e.author,
          e.year,
          e.reading,
          e.stage,
          date(e.date),
          e.updated && "Updated " + date(e.updated),
          writing && e.minutes > 0 && e.minutes + " min read",
          section === "essays" && e.words + " words",
        ]
          .filter(Boolean)
          .join(" · ")}
      </small>
      {e.cover && (
        <Plate
          src={e.cover}
          alt={e.alt!}
          caption={e.caption}
          credit={e.credit}
          source={e.source}
        />
      )}
      {e.note && <p className="note">{e.note}</p>}
      {e.toc && headings.length > 0 && (
        <details>
          <summary>Contents</summary>
          {headings.map((h) => (
            <a key={h.id} href={"#" + h.id}>
              {h.text || h.id}
            </a>
          ))}
        </details>
      )}
      <div className={"prose " + (e.category === "Poetry" ? "verse" : "")}>
        {!writing && e.description && <p>{e.description}</p>}
        {e.started && <p>Started {date(e.started)}</p>}
        {e.completed && <p>Completed {date(e.completed)}</p>}
        {e.category === "Poetry" && !e.mdx ? (
          <p>{e.body}</p>
        ) : (
          <Body
            components={{
              Plate,
              table: ({ children }) => (
                <div className="scroll">
                  <table>{children}</table>
                </div>
              ),
              img: ({ src, alt, title }) => (
                <span className="photo">
                  <Image
                    src={String(src)}
                    alt={alt || ""}
                    width={1200}
                    height={800}
                  />
                  {title}
                </span>
              ),
            }}
          />
        )}
        {e.references && (
          <>
            <h2>References</h2>
            <ol>
              {e.references.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ol>
          </>
        )}
        {e.technologies && <p>{e.technologies.join(" · ")}</p>}
        {e.link && <a href={e.link}>Visit {e.title} ↗</a>}
      </div>
      {related.length > 0 && (
        <section>
          <h2 className="divider">Related essays</h2>
          {related.map((a) => (
            <Row key={a.slug} entry={a} />
          ))}
        </section>
      )}
      {writing && (
        <nav aria-label="Adjacent works" className="adjacent">
          {list[index + 1] && (
            <Link href={list[index + 1].url}>
              ← Previous
              <br />
              {list[index + 1].title}
            </Link>
          )}
          {list[index - 1] && (
            <Link href={list[index - 1].url}>
              Next →<br />
              {list[index - 1].title}
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
