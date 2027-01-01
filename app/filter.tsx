"use client";
import { useState } from "react";
import type { Section } from "@/lib/content";
type RecordInfo = { text: string; facets: Record<string, string[]> };
export function Filter({
  items,
  section,
  children,
}: {
  items: RecordInfo[];
  section: Section;
  children: React.ReactNode[];
}) {
  const [query, setQuery] = useState("");
  const [selected, select] = useState<Record<string, string>>({});
  const [oldest, sort] = useState(false);
  const rows = children.filter(
    (_, i) =>
      items[i].text.includes(query.toLowerCase().trim()) &&
      Object.entries(selected).every(
        ([key, value]) => !value || items[i].facets[key].includes(value),
      ),
  );
  return (
    <>
      <div className="filters">
        <input
          type="search"
          aria-label={"Search " + section}
          placeholder={"Search " + section + "…"}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {Object.keys(items[0].facets).map((key) => {
          const options = Array.from(
            new Set(items.flatMap((i) => i.facets[key])),
          ).sort();
          return (
            options.length > 0 && (
              <select
                key={key}
                aria-label={key}
                value={selected[key] || ""}
                onChange={(e) => select({ ...selected, [key]: e.target.value })}
              >
                <option value="">All {key}</option>
                {options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            )
          );
        })}
        {["essays", "literature"].includes(section) && (
          <select
            aria-label="Publication order"
            value={oldest ? "old" : "new"}
            onChange={(e) => sort(e.target.value === "old")}
          >
            <option value="new">Newest first</option>
            <option value="old">Oldest first</option>
          </select>
        )}
      </div>
      <div aria-live="polite">
        {rows.length ? (
          oldest ? (
            rows.reverse()
          ) : (
            rows
          )
        ) : (
          <p>
            No matching entries.{" "}
            <button
              className="more"
              onClick={() => {
                setQuery("");
                select({});
              }}
            >
              Clear filters
            </button>
          </p>
        )}
      </div>
    </>
  );
}
