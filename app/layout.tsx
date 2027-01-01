import "@fontsource/eb-garamond/400.css";
import "@fontsource/eb-garamond/400-italic.css";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import "./globals.css";
import Link from "next/link";
import { Rss } from "lucide-react";
import { Header } from "./controls";
import site from "@/content/site.json";
import { base, sections, entries, preview } from "@/lib/content";

export const metadata = {
  metadataBase: base,
  title: { default: site.name, template: "%s · " + site.name },
  description: site.intro,
  robots: preview ? { index: false } : undefined,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const index = sections.flatMap((s) =>
    entries(s).map((e) => ({
      title: e.title,
      url: e.url,
      terms: [e.category, e.author, e.description, ...e.tags].join(" "),
    })),
  );
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{document.documentElement.dataset.theme=localStorage.theme||"light"}catch{}',
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header index={index} />
        {preview && <aside className="text-center">Local draft preview</aside>}
        <main id="main">{children}</main>
        <footer>
          <Link href="/">{site.name}</Link>
          <Link href="/rss">
            <Rss size={15} aria-hidden="true" /> Subscribe via RSS
          </Link>
        </footer>
      </body>
    </html>
  );
}
