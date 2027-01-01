import site from "@/content/site.json";
import { metadata as meta } from "@/lib/content";
export const metadata = meta("About", "/about", site.bio[0]);
export default function About() {
  return (
    <article>
      <small>About</small>
      <h1>{site.name}</h1>
      <div className="prose">
        {site.bio.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </article>
  );
}
