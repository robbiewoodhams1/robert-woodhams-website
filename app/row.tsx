import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { date, type Entry } from "@/lib/content";
export function Row({ entry: e }: { entry: Entry }) {
  return (
    <Link href={e.url} className="row">
      {e.cover && <Image src={e.cover} alt={e.alt!} width={100} height={120} />}
      <div>
        <small>
          {[
            e.status === "draft" && "Draft",
            e.status === "example" && "Example",
            e.category,
            e.reading || e.stage,
            date(e.date),
            e.minutes > 0 && e.section === "essays" && e.minutes + " min read",
          ]
            .filter(Boolean)
            .join(" · ")}
        </small>
        <h3>{e.title}</h3>
        {e.author && <p>{e.author}</p>}
        <p>{e.description || e.subtitle}</p>
      </div>
      <ArrowRight />
    </Link>
  );
}
