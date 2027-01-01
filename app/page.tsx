import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Feather,
  LibraryBig,
  Compass,
} from "lucide-react";
import picture from "@/public/images/wanderer-above-the-sea.jpeg";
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
        <figure>
          <Image
            src={picture}
            alt="A man with a walking stick stands on a rocky summit, looking across mist-covered peaks."
            preload
            sizes="(max-width: 760px) min(64vw, 250px), min(28vw, 300px)"
          />
          <figcaption>
            <cite>Wanderer Above the Sea of Fog</cite>
            <br />
            Caspar David Friedrich, 1817
          </figcaption>
        </figure>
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
