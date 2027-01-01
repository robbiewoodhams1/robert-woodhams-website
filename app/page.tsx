import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Feather,
  LibraryBig,
  Compass,
} from "lucide-react";
import downs from "@/public/images/downs.png";
import site from "@/content/site.json";
import { entries, label, metadata as meta, sections } from "@/lib/content";
import { Row } from "./row";

export const metadata = {
  ...meta(site.name, "/"),
  title: { absolute: site.name },
};
export default function Home() {
  const essays = entries("essays", false),
    literature = entries("literature", false);
  const featured = essays.find((e) => e.featured) || essays[0];
  return (
    <>
      <section className="hero">
        <div>
          <h1>{site.name}</h1>
          <p>{site.intro}</p>
          <Link className="more" href="/about">
            More about me <ArrowRight />
          </Link>
        </div>
        <Image
          src={downs}
          alt="Engraving-style view of a chalk path through the rolling North Downs"
          preload
          sizes="(max-width: 760px) 95vw, 600px"
        />
      </section>
      <h2 className="divider">The Archive</h2>
      <div className="collections">
        {sections.map((s, i) => {
          const Icon = [BookOpen, Feather, LibraryBig, Compass][i];
          return (
            <Link href={"/" + s} key={s}>
              <Icon />
              <h3>{label(s)}</h3>
              <p>{site.sections[s]}</p>
              <ArrowRight />
            </Link>
          );
        })}
      </div>
      {featured && (
        <section>
          <h2 className="divider">Featured essay</h2>
          <Row entry={featured} />
        </section>
      )}
      {(
        [
          ["Recent essays", essays.filter((e) => e !== featured)],
          ["Recent literature", literature],
        ] as const
      ).map(
        ([title, list]) =>
          list.length > 0 && (
            <section key={title}>
              <h2 className="divider">{title}</h2>
              {list.slice(0, 3).map((e) => (
                <Row key={e.slug} entry={e} />
              ))}
            </section>
          ),
      )}
    </>
  );
}
