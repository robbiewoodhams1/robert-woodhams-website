import Link from "next/link";
import { absolute, entries, metadata as pageMetadata } from "@/lib/content";
import FeedAddress from "./feed-address";

export const metadata = pageMetadata(
  "Subscribe via RSS",
  "/rss",
  "Follow new essays in your favourite RSS reader.",
);

export default function Subscribe() {
  const feed = entries("essays", false);
  return (
    <article>
      <h1>Subscribe via RSS</h1>
      <div className="prose">
        <p>
          An RSS reader is an app or browser extension that collects new writing
          from the websites you follow. You can follow these essays without
          sharing your email address.
        </p>
        <p>
          Copy the address below. In your reader, choose{" "}
          <strong>Add feed</strong> or <strong>Subscribe</strong>, then paste
          the address. Your reader will check for new essays and show you a link
          to each one.
        </p>
        <FeedAddress url={absolute("/rss.xml")} />
        {feed.some((e) => e.status === "example") && (
          <section>
            <h2>Inside an RSS reader</h2>
            <small>
              Local preview · These examples are excluded from the XML feed.
            </small>
            {feed
              .filter((e) => e.status === "example")
              .slice(0, 2)
              .map((e) => (
                <p key={e.url}>
                  <Link href={e.url}>{e.title}</Link>
                  <br />
                  {e.description}
                </p>
              ))}
          </section>
        )}
        {!feed.some((e) => e.status === "published") && (
          <p className="note">
            You can subscribe now. The feed will be empty until the first essay
            is published.
          </p>
        )}
        <small>
          <a href="/rss.xml">View the raw XML feed</a> · Formatted for RSS
          readers
        </small>
      </div>
    </article>
  );
}
